import ServiceCard from "./ServiceCard";
import { FaEdit } from "react-icons/fa";
import { FaGear, FaKeyboard } from "react-icons/fa6";
import SlideUpSection from "./SlideMotion";

function Services() {
	return (
		<section>
			<SlideUpSection>
				<h2 className="mb-3 font-semibold text-xl md:text-3xl mt-6 sm:m-0">
					Services I Offer
				</h2>

				<p>
					Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio est
					perferendis voluptas in, officiis quod molestias doloremque. Fuga
					explicabo ab earum repellendus, alias consequatur doloremque
					accusantium. Sed officiis nemo itaque.
				</p>

				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 my-8 text-black">
					<ServiceCard
						icon={<FaEdit size={30} />}
						title={"Dummy Text 1"}
						content={
							"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima error nostrum distinctio autem, qui officiis cumque aut numquam vitae maxime odio inventore, voluptate atque porro?"
						}
						subTitle={"Lorem, ipsum I"}
					/>

					<ServiceCard
						icon={<FaGear size={30} />}
						title={"Dummy Text 2"}
						content={
							"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima error nostrum distinctio autem, qui officiis cumque aut numquam vitae maxime odio inventore, voluptate atque porro?"
						}
						subTitle={"Lorem, ipsum II"}
					/>

					<ServiceCard
						icon={<FaKeyboard size={30} />}
						title={"Dummy Text 3"}
						content={
							"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Minima error nostrum distinctio autem, qui officiis cumque aut numquam vitae maxime odio inventore, voluptate atque porro?"
						}
						subTitle={"Lorem, ipsum III"}
					/>
				</div>
			</SlideUpSection>
		</section>
	);
}

export default Services;
