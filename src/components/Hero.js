import Image from "next/image";
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebookSquare, FaInstagramSquare } from "react-icons/fa";

function Hero() {
	const iconClass =
		"h-[30px] w-[30px] cursor-pointer hover:scale-115 transition-transform duration-300";

	return (
		<main className="w-[50%] text-center m-auto flex flex-col gap-6 items-center justify-center h-[88vh] pb-10">
			<h1 className="text-3xl md:text-4xl text-blue-300 mt-6">
				Insharah Amna Shakir
			</h1>

			<h3 className="text-lg md:text-2xl">Full Stack Developer</h3>

			<p className="text-xs md:text-sm">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit tempore
				ea cumque quisquam, sequi, eos architecto molestias omnis odit
				dignissimos magnam.
			</p>

			<div className="flex items-center justify-between w-[60%] my-2">
				<FaFacebookSquare className={iconClass} />
				<FaInstagramSquare className={iconClass} />
				<FaLinkedin className={iconClass} />
			</div>

			<Image
				src={"/profile.svg"}
				alt="profile"
				height={200}
				width={200}
				className="w-[150px] h-[150px] rounded-full mt-2 cursor-pointer"
			/>
		</main>
	);
}

export default Hero;
