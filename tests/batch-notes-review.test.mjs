import test from 'node:test';import assert from 'node:assert/strict';import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const require=createRequire(import.meta.url),M=require('../model.js');const context=vm.createContext({});for(const f of ['courses.js','enrich-courses.js','game-development-course.js'])vm.runInContext(readFileSync(new URL('../'+f,import.meta.url),'utf8'),context);const courses=JSON.parse(JSON.stringify(context.WarLikeCourses));
const base=()=>M.normalize({version:2,progress:{web:{0:true,1:true}},last:{course:'web',step:1}},courses),round=s=>M.normalize(JSON.parse(JSON.stringify(s)),courses);

test('older saves load unchanged, without the optional fields',()=>{
 assert.deepEqual(Object.keys(M.normalize({web:{0:true}},courses)),['version','progress','last']);assert.deepEqual(Object.keys(base()),['version','progress','last']);
 assert.deepEqual(M.normalize({version:2,progress:{},last:null,notes:{},marks:[],log:[]},courses),{version:2,progress:{},last:null});
});

test('lesson notes: saved, limited, removed when empty, kept by backups',()=>{
 let s=M.setNote(base(),'web',1,'  Revoir return  ');assert.equal(M.note(s,'web',1),'  Revoir return  ');assert.equal(M.note(s,'web',0),'');assert.deepEqual(round(s),s);
 s=M.setNote(s,'unity',0,'Classe = moule');assert.deepEqual(Object.keys(s.notes),['web','unity']);
 s=M.setNote(s,'web',1,'   ');assert.equal(M.note(s,'web',1),'');assert.deepEqual(Object.keys(s.notes),['unity']);s=M.setNote(s,'unity',0,'');assert.equal('notes' in s,false);
 assert.throws(()=>M.setNote(base(),'web',0,'x'.repeat(M.NOTE_MAX+1)),/limitée/);
 for(const bad of [{web:{9:'x'}},{fake:{0:'x'}},{web:{0:5}},{web:{0:'x'.repeat(2001)}},[],{web:'x'}])assert.throws(()=>M.normalize({version:2,progress:{},last:null,notes:bad},courses),String(JSON.stringify(bad)).slice(0,30));
});

test('lessons to review: toggled, no duplicates, validated on import',()=>{
 let s=M.toggleMark(base(),'web',2);assert.equal(M.marked(s,'web',2),true);assert.equal(M.marked(s,'web',0),false);s=M.toggleMark(s,'unity',1);assert.deepEqual(s.marks,[{course:'web',step:2},{course:'unity',step:1}]);assert.deepEqual(round(s),s);
 s=M.toggleMark(s,'web',2);assert.deepEqual(s.marks,[{course:'unity',step:1}]);s=M.toggleMark(s,'unity',1);assert.equal('marks' in s,false);
 assert.deepEqual(M.normalize({version:2,progress:{},last:null,marks:[{course:'web',step:0},{course:'web',step:0}]},courses).marks,[{course:'web',step:0}]);
 for(const bad of [[{course:'web',step:9}],[{course:'x',step:0}],[{course:'web',step:'0'}],{},[null]])assert.throws(()=>M.normalize({version:2,progress:{},last:null,marks:bad},courses));
});

test('validation log, streak and weekly count',()=>{
 let s=base();for(const d of ['2026-11-25','2026-11-27','2026-11-28','2026-11-28','2026-11-29'])s=M.logValidation(s,'web',0,d);assert.deepEqual(round(s),s);
 assert.equal(M.streak(s,'2026-11-29'),3);assert.equal(M.streak(s,'2026-11-30'),3);assert.equal(M.streak(s,'2026-12-01'),0);assert.equal(M.streak(s,'2026-11-26'),1);assert.equal(M.streak(base(),'2026-11-29'),0);
 assert.equal(M.recent(s,'2026-11-29',7),5);assert.equal(M.recent(s,'2026-11-29',2),3);assert.equal(M.recent(s,'2026-12-10',7),0);
 assert.throws(()=>M.logValidation(s,'web',0,'29/11/2026'));for(const bad of [[{course:'web',step:0,date:'2026-02-30'}],[{course:'web',step:7,date:'2026-01-01'}],{}])assert.throws(()=>M.normalize({version:2,progress:{},last:null,log:bad},courses));
 let long=base();for(let i=0;i<520;i++)long=M.logValidation(long,'web',0,'2026-01-01');assert.equal(long.log.length,500);
});

test('remaining time and recommended course',()=>{
 const web=courses.find(c=>c.id==='web'),s=base();assert.equal(M.remainingMinutes(s,web),Math.round(web.duration/3));assert.equal(M.remainingMinutes(M.normalize({},courses),web),web.duration);
 assert.equal(M.recommend(s,courses).id,'web');assert.equal(M.recommend(M.normalize({},courses),courses).id,courses[0].id);
 const two=M.normalize({version:2,progress:{web:{0:true},unity:{0:true,1:true}},last:null},courses);assert.equal(M.recommend(two,courses).id,'unity');
 const all={};for(const c of courses)all[c.id]=Object.fromEntries(c.lessons.map((_,i)=>[i,true]));assert.equal(M.recommend(M.normalize({version:2,progress:all,last:null},courses),courses),null);
});

test('lesson search needs two characters and finds titles and content',()=>{
 assert.deepEqual(M.searchLessons(courses,'a'),[]);const hits=M.searchLessons(courses,'addEventListener');assert.ok(hits.some(h=>h.course==='web'&&h.step===2));assert.ok(hits.every(h=>h.title&&h.courseTitle));
 assert.ok(M.searchLessons(courses,'FONCTIONS').some(h=>h.course==='web'&&h.step===1));assert.deepEqual(M.searchLessons(courses,'zzzzqqqq'),[]);assert.ok(M.searchLessons(courses,'le',3).length<=3);
});

test('review only uses validated lessons and never changes progress',()=>{
 const s=base(),pool=M.reviewPool(s,courses);assert.equal(pool.length,4);assert.ok(pool.every(q=>q.course==='web'&&q.step<2&&q.options[q.correct]!==undefined));assert.deepEqual(M.reviewPool(M.normalize({},courses),courses),[]);
 let seed=7;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;const pick=M.pickReview(pool,3,rand);assert.equal(pick.length,3);assert.equal(new Set(pick).size,3);assert.equal(pool.length,4);assert.equal(M.pickReview(pool,9).length,4);assert.deepEqual(M.pickReview([],5),[]);
 const g=M.grade(pick,[pick[0].correct,-1,pick[2].correct]);assert.deepEqual(g,{total:3,right:2,wrong:[1]});assert.deepEqual(M.grade([],[]),{total:0,right:0,wrong:[]});assert.deepEqual(s,base());
});
