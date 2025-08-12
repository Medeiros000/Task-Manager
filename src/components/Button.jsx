function Button(props) {
	const { className = "", children, ...rest } = props;
	const classProp = props.class;
	if ("class" in rest) delete rest.class;

	const combined = `bg-slate-400 text-white p-2 rounded-md hover:bg-slate-500 active:bg-slate-600 ${className} ${
		classProp || ""
	}`.trim();

	return (
		<button className={combined} {...rest}>
			{children}
		</button>
	);
}

export default Button;
