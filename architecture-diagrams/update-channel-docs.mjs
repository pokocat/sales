import fs from 'node:fs';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname);
const mirror=path.resolve(root,'../aiopc-app/public');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const css=`*{box-sizing:border-box}body{margin:0;background:#0b0e16;color:#edf1fa;font:15px/1.85 -apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif}main{max-width:1080px;margin:auto;padding:32px 24px 80px}nav{display:flex;gap:18px;flex-wrap:wrap}a{color:#beb7ff}h1{font-size:30px;line-height:1.4}h2{font-size:20px;color:#c9c1ff}section{background:#141925;border:1px solid #2c3445;border-radius:16px;padding:22px;margin:18px 0}p,li{color:#c4cddd}small{color:#aab5c8}.flow{display:flex;flex-wrap:wrap;align-items:center;gap:12px}.node{flex:1;min-width:170px;padding:18px;border:1px solid #6555a8;border-radius:12px;background:#201c35}.arrow{color:#caff00;font-size:24px}.branch{display:grid;grid-template-columns:1fr 1fr;gap:16px}.ok{border-color:#91ba28;background:#202c17}table{width:100%;border-collapse:collapse}td,th{text-align:left;border-bottom:1px solid #354055;padding:10px}@media(max-width:650px){main{padding:20px 14px}.branch{grid-template-columns:1fr}.flow{flex-direction:column;align-items:stretch}.arrow{transform:rotate(90deg);text-align:center}}`;
const nav=`<nav><a href="index.html">← 系统架构图解索引</a><a href="10-channel-management-flow.html">流程图</a><a href="10-channel-management-logic.html">确认版业务说明</a><a href="10-channel-management-page-plan.html">页面规划（待审核）</a></nav>`;
function shell(title,body){return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}</style></head><body><main>${nav}${body}</main></body></html>`;}
function mdHtml(md){let out='',open=false;for(const line of md.split('\n')){if(line.startsWith('# ')){out+=`<h1>${esc(line.slice(2))}</h1><small>更新：2026-10-10 · 业务确认与页面建议分开标识</small>`;}else if(line.startsWith('## ')){if(open)out+='</section>';out+=`<section><h2>${esc(line.slice(3))}</h2>`;open=true;}else if(line.trim())out+=`<p>${esc(line)}</p>`;}return out+(open?'</section>':'');}
const confirmed=fs.readFileSync(path.join(root,'10-channel-authorization-confirmed.md'),'utf8');
fs.writeFileSync(path.join(root,'10-channel-management-logic.md'),confirmed);
fs.writeFileSync(path.join(root,'10-channel-management-logic.html'),shell('渠道管理业务逻辑 · 确认版',mdHtml(confirmed)));
fs.writeFileSync(path.join(root,'10-channel-management-page-plan.html'),shell('渠道管理页面规划 · 待审核',mdHtml(fs.readFileSync(path.join(root,'10-channel-management-page-plan.md'),'utf8'))));
const chain=items=>`<div class="flow">${items.map((x,i)=>`${i?'<span class="arrow">→</span>':''}<div class="node ${i===items.length-1?'ok':''}">${x}</div>`).join('')}</div>`;
const flow=`<h1>渠道管理业务逻辑图</h1><small>2026-10-10 用户确认版 · 意向登记不是预审核 · 生效后补授权书资料</small>
<section><h2>01 两种入口，汇入同一个正式申请</h2><div class="branch"><div class="node">需要先沟通<br>意向登记 → 推荐人联系 → 发送正式申请链接</div><div class="node">已明确申请<br>直接打开正式授权申请链接</div></div><p>链接不固定等级；申请人从配置允许的等级中选择。意向转入带入资料和等级供本人确认，不重复登记。</p>${chain(['有效关系沿用；无关系自动归属默认账号','平台身份 / 指定项目<br>自选可申请等级','保存条件快照、检查已有记录'])}</section>
<section><h2>02 条件任务与正式授权</h2><div class="branch"><div class="node">条件已满足<br>按配置复用有效记录</div><div class="node">条件未满足<br>申请页执行任务<br>购买任务 → 指定商品/SKU → 下单付款 → 回写</div></div><p>没有购买任务不生成门槛订单；没有款项不强制核款。普通购买不自动构成申请。</p>${chain(['涉及款项核验到账','人工审批 / 达标自动授权<br>由模式配置决定','身份／项目授权生效','补授权书资料 → 发放授权书'])}<p>平台身份不显示项目；项目申请需有效平台身份，按该项目配置执行同一流程。账号绑定独立控制对应经营能力，不与证书资料混同。</p></section>
<section><h2>03 发展关系与操作权限</h2>${chain(['D1-D3 公司角色<br>D1默认操作，D2/D3查看<br>权限可配置','D4 → D5、团长、客户<br>D5 → 团长、客户'])}<p>无归属进入默认推荐账号，可跟进、分配；审核和财务能力另按权限校验。已有关系不因新链接被覆盖，变更留痕。G关系独立。</p></section>
<section><h2>04 申请状态及异常</h2><p>正式申请：待审核 / 已通过 / 已拒绝 / 已暂停。任务、核款是卡内阶段，意向跟进不混入审批状态。</p>${chain(['拒绝 → 记录原因与到账情况','需退款 → 财务处理并回写','退款后条件重算 → 按配置复核'])}<p>已通过即授权生效；未发证不阻止生效。暂停记录范围、原因，恢复先复核。</p></section>
<section><h2>05 订单、提货与模块协同</h2>${chain(['渠道管理：资格与关系','订单管理：关联任务订单／履约','库存：云仓可提量、出库','财务：核款、退款及结算'])}<p>提货可送本人、其他渠道、零售客户指定地址，不要求收件人属于下级；校验权限、货权、数量、规格与地址。不重复收货款、计门槛或佣金。实体仓仍走普通出库。渠道订单监管仅查询与跳转，不复制订单事实。</p></section>
<section><h2>06 对应页面规划（待审核）</h2>${chain(['授权申请<br>意向登记 / 正式申请','我的渠道<br>档案 / 项目 / 经营摘要','关系链<br>发展归属与调整记录'])}<p>供应结算同款三Tab与搜索筛选、紧凑状态、翻页、白色圆角卡片。<a href="10-channel-management-page-plan.html">查看各Tab字段、按钮与验收场景 →</a></p></section>`;
fs.writeFileSync(path.join(root,'10-channel-management-flow.html'),shell('渠道管理业务逻辑图',flow));
const update=`<section class="section" id="channel-confirmed-20261010"><h2>渠道授权规则更新 · 2026-10-10 已确认</h2><p>意向登记可跳过；正式链接不锁定等级，申请人从配置允许的等级中自选。无关系自动归属默认推荐账号。有关系沿用，变更留痕。</p><p>正式申请 → 条件任务（购买从任务直接下单）→ 涉及款项核验到账 → 按配置人工审批或自动授权 → 身份/项目生效 → 补授权书资料、发放授权书。</p><p>D4可发展D5、团长、客户；D5仅团长、客户。云仓提货可送本人、其他渠道、客户指定地址，不限定下属关系。</p><p><a href="10-channel-management-logic.html">确认版业务说明</a> · <a href="10-channel-management-flow.html">对应流程图</a> · <a href="10-channel-management-page-plan.html">三Tab页面规划（待审核）</a></p></section>`;
// Apply only scoped text substitutions to each copy independently, preserving unrelated parallel edits.
const pairs=[
['补充资料和账号授权\n→ 正式生效','按配置人工审批或自动授权 → 正式生效\n→ 补充授权书资料并发放；账号绑定按经营功能配置'],
['授权审核 → 补资料和账号授权 → 正式生效','按配置人工审批或自动授权 → 正式生效 → 补授权书资料并发放'],
['授权审核 → 补充资料与账号授权 → 正式生效','按配置人工审批或自动授权 → 正式生效 → 补授权书资料并发放'],
['由货权渠道为旗下下属渠道发起','由货权渠道发起，可送本人、其他渠道或客户指定地址'],
['由货权渠道为旗下渠道发起','由货权渠道发起，可送本人、其他渠道或客户指定地址'],
['提货由货权渠道发给其下属渠道','提货由货权渠道发往本人、其他渠道或客户指定地址'],
['提货对象是货权渠道的下属渠道','提货对象可以是本人、其他渠道或客户指定地址'],
['有云仓货权的渠道为其下属渠道发起的出库动作','有云仓货权的渠道向本人、其他渠道或客户指定地址发起的出库动作'],
['货权渠道发给下属渠道','货权渠道发往指定地址'],
['仅已有云仓货权、发给下属渠道','仅已有云仓货权、发往指定地址'],
['仅已有云仓货权的渠道向其下属渠道发起','仅已有云仓货权的渠道向指定地址发起'],
['提货对象是渠道旗下渠道','提货对象可以是本人、其他渠道或零售客户'],
['仅由有云仓货权的渠道为旗下渠道发起','仅由有云仓货权的渠道向指定地址发起'],
['已有云仓货权的渠道下属渠道','已有云仓货权的渠道向指定地址交付'],
['校验下属渠道','校验收件信息'],['校验云仓货权、目标下属关系、可提数量','校验操作权限、云仓货权、收件信息、可提数量'],
['`targetSubChannelId`、云仓货权','收件信息、云仓货权'],
['ownerChannelId、targetSubChannelId','ownerChannelId、recipientType、recipientSnapshot（收件渠道ID可选）'],
['parentChannelId / targetSubChannelId','parentChannelId / recipientSnapshot'],
['货权渠道 → 下属渠道 → 云仓货权校验','货权渠道 → 指定收件人 → 云仓货权校验'],
['渠道云仓货权 → 下属渠道 → 云仓出库','渠道云仓货权 → 指定收件地址 → 云仓出库'],
['渠道云仓库存 → 下属渠道 → 提货出库','渠道云仓库存 → 指定收件地址 → 提货出库'],
['发起渠道 → 下属渠道','发起渠道 → 指定收件地址']
];
for(const dir of [root,mirror]){
 for(const name of fs.readdirSync(dir).filter(n=>/^(07|09|11|13|业务逻辑总说明|index)/.test(n)&&/\.(html|md)$/.test(n))){
  const file=path.join(dir,name);let s=fs.readFileSync(file,'utf8');for(const [a,b]of pairs)s=s.replaceAll(a,b);
  if(name==='09-authorization-order-flow.html')s=s.replace('<strong>预授权通过</strong><p>允许进入门槛流程，正式经营权限尚未生效。</p>','<strong>自选申请等级</strong><p>意向登记可跳过；正式链接进入后选择配置允许的等级。</p>').replace('<strong>创建门槛订单</strong>','<strong>执行条件任务</strong>').replace('补充资料完成后开通平台或项目经营权限。','条件及到账满足后，按配置人工审批或自动生效；生效后补授权书资料。');
  if(name==='业务逻辑总说明.md'){const start=s.indexOf('```text\n平台身份申请');const end=s.indexOf('```',start+8);if(start>=0&&end>start)s=s.slice(0,start)+'```text\n意向登记 → 推荐人沟通 → 正式申请链接（意向登记可跳过）\n→ 自选配置允许的等级；无关系默认归属指定账号\n→ 检查条件，申请内执行任务（购买任务直接下单）\n→ 涉及款项核验到账\n→ 按配置人工审批或自动授权 → 身份生效\n→ 生效后补授权书资料、发放授权书\n项目授权需有效平台身份，按项目配置执行同一原理。\n'+s.slice(end);}
  if(['index.html','业务逻辑总说明.html','09-authorization-order-flow.html','13-order-data-model.html'].includes(name)&&!s.includes('id="channel-confirmed-20261010"'))s=s.replace('</h1>','</h1>'+update);
  fs.writeFileSync(file,s);
 }
}
for(const name of ['10-channel-authorization-confirmed.md','10-channel-management-logic.md','10-channel-management-logic.html','10-channel-management-flow.html','10-channel-management-page-plan.md','10-channel-management-page-plan.html'])fs.copyFileSync(path.join(root,name),path.join(mirror,name));
console.log('Updated channel documents, linked index, and independently preserved public copies.');
