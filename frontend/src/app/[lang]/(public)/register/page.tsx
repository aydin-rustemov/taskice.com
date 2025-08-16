import Register from "@/components/Auth/RegisterPage/Register";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
   const { lang } = await params;
    const dict = await getDictionary(lang);
  
  return (
    <div>
      <Register dict={dict.auth}/>
    </div>
  );
}
