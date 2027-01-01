import Presentation from "@/components/sales/Presentation";
import { getCurrentRep } from "@/lib/sales/auth";

export default async function SalesPage({searchParams}: {searchParams: {original?: string}}) {
  if (searchParams.original === "1" || !(await getCurrentRep())?.repId || !process.env.SALES_REVIEW_KEY) {
    return <Presentation />;
  }
  return <div style={{height:"100dvh",display:"flex",flexDirection:"column",background:"#0A1A2F",color:"white"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,padding:"8px 16px",fontSize:13}}>
      <span>Staff review · 18 slides · Sample only · No records saved</span>
      <a style={{textDecoration:"underline",color:"#B4EF94"}} href="/sales?original=1">Original sales tools</a>
    </div>
    <iframe title="Private presentation review" sandbox="allow-scripts" src="/sales/review" style={{width:"100%",border:0,flex:1,minHeight:0}} />
  </div>;
}
