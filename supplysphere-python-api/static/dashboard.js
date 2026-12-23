const $ = id => document.getElementById(id);
let offset = 0, count = 0;
function formatDate(value){if(!value)return 'No activity yet';const date=new Date(value);return Number.isNaN(date.getTime())?'Unknown':date.toLocaleString();}
function cell(row,value){const td=document.createElement('td');td.textContent=value??'-';row.appendChild(td);return td;}
async function load(){
 $('error').textContent='';
 const limit=Number($('limit').value);
 const params=new URLSearchParams({sort_by:$('sort').value,order:$('order').value,status:$('status').value,limit:String(limit),offset:String(offset)});
 try{
  const response=await fetch('/api/dashboard?'+params,{cache:'no-store'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const data=await response.json();count=data.total_filtered;
  $('total').textContent=data.summary.total;
  $('success').textContent=data.summary.successful;
  $('updated').textContent=formatDate(data.summary.last_updated);
  $('mode').textContent=data.mode;
  const tbody=$('rows');tbody.replaceChildren();
  if(!data.items.length){const tr=document.createElement('tr');cell(tr,'No AI activity recorded yet. Connect your Python AI worker to populate this dashboard.').colSpan=9;tbody.appendChild(tr);}
  for(const item of data.items){
   const tr=document.createElement('tr');cell(tr,item.id);cell(tr,item.request_type);cell(tr,item.reference);cell(tr,item.model);
   const td=cell(tr,'');const badge=document.createElement('span');badge.className='badge '+item.status;badge.textContent=item.status;td.appendChild(badge);
   cell(tr,item.confidence==null?'-':item.confidence+'%');cell(tr,item.reasoning||'-');cell(tr,item.source);cell(tr,formatDate(item.created_at));tbody.appendChild(tr);
  }
  $('range').textContent=count?`${offset+1}-${Math.min(offset+limit,count)} of ${count} records`:'0 records';
  $('prev').disabled=offset===0;$('next').disabled=offset+limit>=count;
 }catch(e){$('error').textContent='Could not load dashboard: '+e.message;}
}
for(const id of ['sort','order','status','limit'])$(id).addEventListener('change',()=>{offset=0;load();});
$('refresh').addEventListener('click',load);
$('prev').addEventListener('click',()=>{offset=Math.max(0,offset-Number($('limit').value));load();});
$('next').addEventListener('click',()=>{if(offset+Number($('limit').value)<count){offset+=Number($('limit').value);load();}});
load();
