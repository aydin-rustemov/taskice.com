"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/getDictionary";
import toast from "react-hot-toast";

const useError = () => {
  const params = useParams<{ lang: string }>();
  const [errorJson, setErrorJson] = useState();
  const errorFunc = (error: any) => {
    if (!error.response) {
      toast.error("ERROR");
    }
    if (errorJson) {
      const errorMessage = errorJson[error.response.data.error.message];

      toast.error(errorMessage);
    }
  };
  useEffect(() => {
    async function getDict() {
      const dict = await getDictionary(params.lang);
      setErrorJson(dict.error);
    }
    getDict();
  }, [params.lang]);

  return { errorFunc };
};

export default useError;
