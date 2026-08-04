import { redirect } from "next/navigation";

import { auth } from "@/auth";
import StartupForm from "@/components/StartupForm";

export const metadata = {
  title: "Submit your post",
  description: "Share your startup with the LifePost community.",
};

/**
 * Create Startup Page Component
 * This page allows authenticated users to submit their startup posts
 */
export default async function CreateStartupPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  return (
    <>
      <section className="green_container min-h-[230px]">
        <h1 className="heading">Submit Your Post</h1>
        <p className="sub-heading mt-2">
          Share your startup journey with our community.
        </p>
      </section>

      <StartupForm />
    </>
  );
}
