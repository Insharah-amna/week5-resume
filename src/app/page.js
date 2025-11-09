import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";

function Page() {
	return (
		<div className="bg-[#0e1127] min-h-screen">
			<Navbar />
			<Hero />

			<div className="flex flex-col items-center justify-center">
				<div className="max-w-[1440px] px-10 flex flex-col gap-4">
					<Services />

					<Projects />
				</div>
			</div>
		</div>
	);
}

export default Page;
