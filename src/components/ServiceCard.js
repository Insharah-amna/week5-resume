function ServiceCard({ icon, title, content, subTitle }) {
	return (
		<div className="flex flex-col gap-5 justify-center items-center bg-white/80 rounded-md p-8 hover:scale-103 transition-transform duration-300">
			{icon}

			<h4 className="text-xl">{title}</h4>

			<p>{content}</p>

			<h5>{subTitle}</h5>
		</div>
	);
}

export default ServiceCard;

// component is when function returns html (UI)
