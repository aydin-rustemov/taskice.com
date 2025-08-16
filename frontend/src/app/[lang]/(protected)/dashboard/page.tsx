import Dashboard from "@/components/Dashboard/Dashboard";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
   const { lang } = await params;
    const dict = await getDictionary(lang);
   
  
  return (
    <div>
      <Dashboard/>
    </div>
  );
}
