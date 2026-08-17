import { redirect } from "next/navigation";
import { getChatGPTUser } from "./chatgpt-auth";
import { Workspace } from "./workspace";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getChatGPTUser();
  if (!user) redirect("/login");

  return <Workspace user={{ name: user.displayName, email: user.email }} />;
}
