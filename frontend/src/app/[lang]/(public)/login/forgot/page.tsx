import ForgotPassword from "@/components/Auth/ForgotPassword/ForgotPassword";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
   const { lang } = await params;
    const dict = await getDictionary(lang);
  
  return (
    <div>
     <ForgotPassword dict={dict.auth}/>
    </div>
  );
}
