"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AboutRedirectClient() {
	const router = useRouter();

	useEffect(() => {
		router.replace("/career/");
	}, [router]);

	return (
		<main
			id="main-content"
			style={{ paddingTop: "96px", paddingBottom: "48px" }}
		>
			<p>
				Redirecting to <Link href="/career/">Career</Link>&hellip;
			</p>
		</main>
	);
}
