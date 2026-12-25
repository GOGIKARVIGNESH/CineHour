import Link from "next/link";
import { PageIntro } from "@/components/cards";
import { PreferenceForm, ProfileForm } from "@/components/account";
import { signOut } from "@/lib/actions";
import { library } from "@/lib/library";
import { requireViewer } from "@/lib/supabase";

export const metadata = { title: "Settings", robots: { index: false, follow: false } };
export default async function Settings() {
  await requireViewer("/settings");
  const account = await library();
  return <div className="shell page-space stack-wide">
    <PageIntro title="Settings">Manage your profile, discovery preferences and privacy.</PageIntro>
    {account?.unavailable && <p className="notice" role="status">Your account database is unavailable. Try again after the database setup is complete.</p>}
    {account && !account.unavailable && <div className="two-col"><ProfileForm profile={account.profile}/><PreferenceForm preferences={account.preferences}/></div>}
    <div className="buttons"><Link className="button secondary" href="/reset-password">Change password</Link>
      <form action={signOut}><button type="submit" className="button secondary">Sign out</button></form></div>
  </div>;
}
