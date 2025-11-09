"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import SlideUpSection from "./SlideMotion";

function Projects() {
	const imageRows = [
		[
			{ src: "/nezuko.jpeg", alt: "Nezuko" },
			{ src: "/tanjiro.jpeg", alt: "Tanjiro" },
		],
		[
			{ src: "/kamado.jpeg", alt: "Kamado" },
			{ src: "/rengoku.jpeg", alt: "Rengoku" },
		],
		[
			{ src: "/tomioka.jpeg", alt: "Tomioka" },
			{ src: "/zenitsu.jpeg", alt: "Zenitsu" },
		],
	];

	return (
		<section>
			<SlideUpSection>
				<h2 className="mb-3 font-semibold text-2xl sm:text-3xl">My Projects</h2>

				<p>
					Lorem ipsum dolor sit amet consectetur adipisicing elit. At ipsum
					laudantium numquam consectetur consequatur ipsam minus aperiam esse
					atque sint illum magnam non tempora cumque eaque quod reprehenderit
					nisi excepturi, odio dolor! Veniam delectus odit amet hic eaque
					inventore minima fuga neque aliquam, perferendis corrupti fugit
					officiis quia fugiat consectetur corporis facere recusandae ratione
					iure?
				</p>

				<div className="my-10 flex flex-col gap-10 sm:gap-14 px-5">
					{imageRows.map((row, rowIndex) => (
						<motion.div
							key={rowIndex}
							className="grid grid-cols-1 sm:grid-cols-2 gap-y-10 sm:gap-x-2 justify-between"
							initial={{ opacity: 0, y: 60 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{
								duration: 0.6,
								ease: "easeOut",
								delay: rowIndex * 0.1,
							}}
							viewport={{ once: true, amount: 0.2 }}
						>
							{row.map((item, i) => (
								<div key={i} className="flex justify-center">
									<Image
										src={item.src}
										alt={item.alt}
										width={400}
										height={200}
										className="w-[100%] sm:w-[90%] h-[210px] sm:h-[260px] object-cover rounded-lg hover:scale-105 transition-transform duration-300"
									/>
								</div>
							))}
						</motion.div>
					))}
				</div>
			</SlideUpSection>
		</section>
	);
}

export default Projects;
