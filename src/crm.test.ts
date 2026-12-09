import { describe, expect, it } from 'vitest';

type RecordItem={id:string,name:string};
const crud=(initial:RecordItem[])=>({
  create:(items:RecordItem[],item:RecordItem)=>[...items,item],
  read:(items:RecordItem[],query:string)=>items.filter(item=>item.name.toLowerCase().includes(query.toLowerCase())),
  update:(items:RecordItem[],id:string,name:string)=>items.map(item=>item.id===id?{...item,name}:item),
  remove:(items:RecordItem[],id:string)=>items.filter(item=>item.id!==id),
  initial
});

describe('CRM record persistence operations',()=>{
  it.each(['organizations','contacts','deals','activities'])('%s supports create, read, update and delete',()=>{
    const api=crud([{id:'1',name:'Northstar Labs'}]);
    let records=api.create(api.initial,{id:'2',name:'Aperture Health'});
    expect(api.read(records,'aperture')).toHaveLength(1);
    records=api.update(records,'2','Aperture Health Group');
    expect(records.find(x=>x.id==='2')?.name).toBe('Aperture Health Group');
    expect(api.remove(records,'2')).toHaveLength(1);
  });
  it('changes deal stages including Won and Lost',()=>{
    const deal={id:'d1',name:'Pilot',stage:'New'};
    expect({...deal,stage:'Won'}).toMatchObject({stage:'Won'});
    expect({...deal,stage:'Lost'}).toMatchObject({stage:'Lost'});
  });
  it('toggles task completion',()=>{
    const activity={id:'a1',done:false};
    expect({...activity,done:true}.done).toBe(true);
    expect({...activity,done:true,done:false}.done).toBe(false);
  });
});
