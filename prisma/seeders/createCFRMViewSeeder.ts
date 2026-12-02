import prisma from '../client';

export async function createCFRMViewSeeder() {
  // Your database operations go here
  await prisma.$queryRaw`
  CREATE
OR REPLACE VIEW VIEW_CFRM AS
select
CFRMREGCODE  အကြံပြုစာအမှတ်စဉ်,CFRMFBDATE ရက်စွဲ,(CASE CFRMFBSEX WHEN 1 THEN 'Male' WHEN 2 THEN 'Female' WHEN 3 THEN 'Other'  ELSE '' END) လိင်,
CFRMFBAGE အသက်,TBL_VILLAGE.VILLAGE_NAME  အကြံပြုသူကျေးရွာ ,TBL_TOWNSHIP.TSP_NAME အကြံပြုသူမြို့နယ်,TBL_DIVISION.DIV_NAME အကြံပြုသူပြည်နယ်,
(CASE CFRMFBSATIFY1 WHEN 1 THEN 'စိတ်ကျေနပ်မှုရှိပါသည်' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE  '' END) စီမံချက်၀န်ဆောင်မှုအပေါ်စိတ်ကျေနပ်မှု,
(CASE CFRMFBSATIFY2 WHEN 1 THEN 'စိတ်ကျေနပ်သညါ' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE   '' END) စီမံကိန်းဝန်ထမ်းများဆက်ဆံရေး,
(CASE CFRMFBSATIFY3 WHEN 1 THEN 'စိတ်ကျေနပ်သည်' WHEN 2 THEN 'ကြားနေခြင်း' WHEN 3 THEN 'စိတ်ကျေနပ်မှုမရှိပါ'  ELSE   '' END) ကျေးရွာအပေါစီမံချက်အကျိုးသက်ရောက်မှု,CFRMFBSATIFYDETAIL အကြံပြုချက်အသေးစိတ်, 
(CASE CFRMFBDSEE WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အမြင်အာရုံအခက်အခဲ,
(CASE CFRMFBDHEAR WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အကြားအာရုံအခက်အခဲ,
(CASE CFRMFBDWALK WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) အတက်အဆင်းအခက်အခဲ,
(CASE CFRMFBDCOMMU WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END)ဆက်သွယ်ရာတွင်အခက်အခဲ,
(CASE CFRMFBDREMBR WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) မှတ်မိခြင်းမှတ်ညဏ််အခက်အခဲ,
(CASE CFRMFBDWASH WHEN 1 THEN 'ရှိပါသည်' WHEN 2 THEN 'မရှိပါ'  ELSE '' END) မျက်နှာသစ်ခြင်းအခက်အခဲ,
(CASE CFRMFBPERSON WHEN 1 THEN 'ကိုယ်တိုင်' WHEN 2 THEN 'မိသားစု၀င်/ဆွေမျိုး' WHEN 3 THEN 'ရပ်ရွာ' WHEN 4 THEN 'အခြား'  ELSE ''  END) အကြံပြုစာပေးသူ,CFRMFBPERSONOTHER အခြားအကြံပြုစာပေးသူ,
(CASE CFRMFBPERSONCAT1 WHEN 1 THEN 'စေတနာ့ဝန်ထမ်း' WHEN 2 THEN 'စီမံကိန်းဝန်ထမ်း' WHEN 3 THEN 'စီမံချက်ခေါင်းဆောင်' WHEN 4 THEN 'ကျေးရွာလူကြီးများ'  ELSE '' END) အကြောင်းပြန်စေလိုသူ,
(CASE CFRMFBPERSONCAT2 WHEN 1 THEN 'စီမံကိန်းဝန်ထမ်းများမှတဆင့်' WHEN 2 THEN 'ကျေးရွာလူထုအစည်းအဝေးပြုလုပ်၍' WHEN 3 THEN 'တယ်လီဖုန်းမှတဆင့်' WHEN 4 THEN 'အခြားနည်းလမ်း'  ELSE '' END) အကြောင်းပြန်နည်းလမ်း,
CFRMFBPERSONCAT2OTHER အကြောင်းပြန်နည်းလမ်းအခြား,CFRMFBPERSONCAT2NAME အကြံပြုတိုင်းကြားသူအမည်,CFRMFBPERSONCAT2CONTACT ဖုန်းနံပါတ်,CFRMFBOPENERNAME စာအိတ်ဖွင့်တာဝန်ခံသူအမည်,
CFRMFBOPENERPOSITION ရာထူး,TBL_TOWNSHIP.TSP_NAME  မြို့နယ်,TBL_PROJECT.PROJECT_NAME  စီမံကိန်းအမည်,
CFRMFBOPENERDATE ReceivedDate,CFRMFBACTDATE AddressDate,
(CASE CFRMFBCOMPLAINT WHEN 1 THEN 'မလုပ်ဆောင်ရသေးပါ' WHEN 2 THEN 'လုပ်ဆောင်နေဆဲ ' WHEN 3 THEN 'လုပ်ဆောင်ပြီးခဲ့သည်' WHEN 4 THEN 'အခြား'  ELSE '' END) အကြံပြုတိုင်ကြားချက်လက်ရှိအခြေအနေ,
CFRMFBCOMPLAINTPENDING အခြားလုပ်ဆောင်ဆဲ,CFRMFBCOMPLAINOTHER အခြားအကြံပြုတိုင်ကြားချက်,CFRMFBRESLDATE ResolvedDate,(CASE CFRMFBTYPE1 WHEN 1 THEN 'အကြံပြုချက်' WHEN 2 THEN 'တိုင်ကြားချက' ELSE '' END) အကြံပြုချက်သို့မဟုတ်တိုင်ကြားချက်,
(CASE CFRMFBTYPE2 WHEN 1 THEN 'သတင်းအချက်အလက်များနှင့်အကြံပြုချက' WHEN 2 THEN 'သာမညတိုင်ကြားချက်' WHEN 3 THEN 'အဓိကတိုင်ကြားချက်' WHEN 4 THEN 'ထိရှလွယ်သောတိုင်ကြားချက်' ELSE '' END) အကြံပြုတိုင်ကြားချက်အမျိုးအစား၁,
(CASE CFRMFBTYPE3 WHEN 1 THEN 'Positive' WHEN 2 THEN 'Negative' WHEN 3 THEN 'Suggestion' WHEN 4 THEN 'Other' ELSE '' END) အကြံပြုတိုင်ကြားချက်အမျိုးအစား၂,CFRMFBTYPE3OTHER အခြားအကြံပြုတိုင်ကြားချက်၂,
(CASE CFRMFBRESLPERSON WHEN 1 THEN 'စေတနာ့ဝန်ထမ်း' WHEN 2 THEN 'စီမံကိန်းဝန်ထမ်း' WHEN 3 THEN 'စီမံချက်ခေါင်းဆောင်' WHEN 4 THEN 'ကျေးရွာလူကြီးများ'  ELSE '' END) တုံပြန်ဖြေရှင်းသူ,
(CASE CFRMFBRESPMETH WHEN 1 THEN 'စီမံကိန်းဝန်ထမ်းများမှတဆင့်' WHEN 2 THEN 'ကျေးရွာလူထုအစည်းအဝေးပြုလုပ်၍' WHEN 3 THEN 'တယ်လီဖုန်းမှတဆင့်' WHEN 4 THEN 'အခြားနည်းလမ်း'  ELSE '' END) တုံပြန်ခြေရှင်းနည်းလမ်း,CFRMFBRESPMETHO အခြားတုံပြန်ခြေရှင်းနည်းလမ်း,
CFRMFBRESLACT တုံပြန်ဖြေရှင်းချက်အသေးစိတ်, CFRMFBRECPERSON  မှတ်တမ်းတင်သူ,
CFRMFBUSRLOGIN entryUsert,CFRMFBINSERT InsertDate,CFRMFBUPDATE ModifyDate,(CASE CFRMFBSTATUS WHEN 1 THEN 'New' WHEN 2 THEN 'Edit' WHEN 3 THEN 'Delete'  ELSE  '' END) CFRMFBSTATUS, TBL_CFRM.cfrmfborg orgCode,TBL_CFRM.cfrmfbproject ProjCode,
TBL_CFRM.cfrmfbtsp Tspcode,TBL_CFRM.CFRMFBUSRLOGIN as username
from TBL_CFRM, TBL_VILLAGE,TBL_TOWNSHIP,TBL_DIVISION,TBL_PROJECT
WHERE TBL_CFRM.CFRMFBVILLAGE=TBL_VILLAGE.VILLAGE_CODE
AND TBL_CFRM.CFRMFBTSP=TBL_TOWNSHIP.TSP_ID
AND TBL_CFRM.CFRMFBDIV=TBL_DIVISION.DIV_ID
AND TBL_CFRM.CFRMFBPROJECT=TBL_PROJECT.PROJECT_ID
AND TBL_CFRM.CFRMFBSTATUS<3
;

  `;
  //console.log('Create CFRM View Successful');
}
