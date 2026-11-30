((root,factory)=>{const api=factory();root.JobDemo=api;if(typeof module==='object'&&module.exports)module.exports=api;})(globalThis,()=>{
  'use strict';
  const education=['不限','大专','本科','硕士','博士'];
  const dimensions=[['direction','岗位方向',25],['skills','技能',25],['experience','年限',15],['education','学历',10],['location','地点',10],['salary','薪资',10],['preference','偏好',5]];
  function assess(profile,job,values,other='none'){
    const checks=[];
    const rank=value=>education.indexOf(value);
    checks.push({name:'学历门槛',requirement:job.education,candidate:profile.education,status:job.education==='不限'?'pass':rank(profile.education)<0?'unknown':rank(profile.education)>=rank(job.education)?'pass':'fail'});
    checks.push({name:'最低年限',requirement:job.minYears===null?'待填写':job.minYears+' 年',candidate:profile.years===null?'待填写':profile.years+' 年',status:job.minYears===null?'unknown':job.minYears===0?'pass':profile.years===null?'unknown':profile.years>=job.minYears?'pass':'fail'});
    if(other!=='none')checks.push({name:'其他硬性条件（人工核对）',requirement:'按实际 JD 核对',candidate:other==='pass'?'已满足':other==='fail'?'不满足':'待核对',status:other});
    const raw=dimensions.reduce((sum,[id,,max])=>sum+Math.max(0,Math.min(max,Number(values[id])||0)),0);
    const failures=checks.filter(check=>check.status==='fail').length,pending=checks.some(check=>check.status==='unknown');
    const cap=failures>=2?59:failures===1?79:100,score=Math.min(Math.round(raw),cap),grade=score>=90?'A':score>=60?'B':'C';
    return {raw,score,grade,failures,pending,checks,cap};
  }
  const jobs=[
    ['j01','AI 产品经理','示例智研科技','上海',18,28,3,'本科',['AI','产品','需求分析']],['j02','产品助理','示例云启团队','杭州',8,12,0,'本科',['应届','产品','原型']],['j03','数据分析师','示例数策公司','北京',16,24,2,'本科',['SQL','分析','指标']],['j04','前端开发工程师','示例界面实验室','深圳',18,30,3,'本科',['JavaScript','React','前端']],['j05','内容运营','示例学习科技','杭州',10,16,1,'大专',['内容','运营','教育']],['j06','算法研究员','示例模型研究院','北京',25,40,3,'硕士',['算法','模型','研究']],['j07','用户研究员','示例体验团队','上海',14,22,2,'本科',['访谈','研究','体验']],['j08','测试工程师','示例质效软件','深圳',12,20,1,'本科',['测试','自动化','质量']],['j09','产品运营','示例成长平台','上海',12,18,2,'本科',['运营','增长','数据']],['j10','项目协调员','示例协作公司','杭州',9,14,1,'大专',['沟通','项目','进度']],['j11','交互设计师','示例设计工作室','北京',15,25,2,'本科',['交互','原型','设计']],['j12','AI 应用实习生','示例工具团队','深圳',6,9,0,'本科',['实习','AI','工具']]
  ].map(([id,title,company,city,minSalary,maxSalary,minYears,education,tags])=>({id,title,company,city,minSalary,maxSalary,minYears,education,tags,description:'虚构演示岗位：参与'+tags.join('、')+'相关工作，整理需求、协作推进并记录结果。岗位、公司与薪资均为示例。'}));
  return {education,dimensions,assess,jobs};
});
