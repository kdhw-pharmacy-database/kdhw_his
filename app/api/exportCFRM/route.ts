import prisma from '@/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
var XLSX = require('xlsx');
import * as fs from 'fs';
import { KDHWORGCODE } from '@/lib/constants';

XLSX.set_fs(fs);

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const type = url.searchParams.get('type');
  //console.log(type);
  const query = `
  SELECT * FROM VIEW_CFRM
  WHERE (${type} BETWEEN STR_TO_DATE(?, '%Y-%m-%d') AND STR_TO_DATE(?, '%Y-%m-%d'))
  AND ORGCODE = ?
`;

  const data: any[] = await prisma.$queryRawUnsafe(
    query,
    from,
    to,
    KDHWORGCODE
  );
  //အကြံပြုစာအမှတ်စဉ်,လိင်,အသက်,အကြံပြုသူကျေးရွာ,အကြံပြုသူမြို့နယ်,အကြံပြုသူပြည်နယ်,စီမံချက်၀န်ဆောင်မှုအပေါ်စိတ်ကျေနပ်မှု, စီမံကိန်းဝန်ထမ်းများဆက်ဆံရေး,ကျေးရွာအပေါစီမံချက်အကျိုးသက်ရောက်မှု,အကြံပြုချက်အသေးစိတ်,
  // အမြင်အာရုံအခက်အခဲ,အကြားအာရုံအခက်အခဲ,အတက်အဆင်းအခက်အခဲ,ဆက်သွယ်ရာတွင်အခက်အခဲ,မှတ်မိခြင်းမှတ်ညဏ််အခက်အခဲ,မျက်နှာသစ်ခြင်းအခက်အခဲ,အကြံပြုစာပေးသူ,အခြားအကြံပြုစာပေးသူ,အကြောင်းပြန်စေလိုသူ,အကြောင်းပြန်နည်းလမ်း,
  // အကြောင်းပြန်နည်းလမ်းအခြား,အကြံပြုတိုင်းကြားသူအမည်,ဖုန်းနံပါတ်,စာအိတ်ဖွင့်တာဝန်ခံသူအမည်,ရာထူး,မြို့နယ်,စီမံကိန်းအမည်,ReceivedDate,AddressDate,အကြံပြုတိုင်ကြားချက်လက်ရှိအခြေအနေ, အခြားလုပ်ဆောင်ဆဲ,အခြားအကြံပြုတိုင်ကြားချက်,ResolvedDate,
  // အကြံပြုချက်သို့မဟုတ်တိုင်ကြားချက်,အကြံပြုတိုင်ကြားချက်အမျိုးအစား၁,အကြံပြုတိုင်ကြားချက်အမျိုးအစား၂, အခြားအကြံပြုတိုင်ကြားချက်၂,တုံပြန်ဖြေရှင်းသူ,တုံပြန်ခြေရှင်းနည်းလမ်း,အခြားတုံပြန်ခြေရှင်းနည်းလမ်း,တုံပြန်ဖြေရှင်းချက်အသေးစိတ်,မှတ်တမ်းတင်သူ,entryUsert,InsertDate,ModifyDate
  //sql = await `select * from view_cfrm where ${a.type} between To_Date('${a.sDate}','YYYY-MM-DD') and To_Date('${a.eDate}','YYYY-MM-DD') and orgcode='${a.orgID}'`
  return NextResponse.json(data);
}
