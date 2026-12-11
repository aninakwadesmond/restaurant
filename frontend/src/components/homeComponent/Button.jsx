function Button({
  style,
  title,
  onHandleOrder = () => {},
  textSize = 'text-[.8rem]',
  type = 'button',
  disable = false,
}) {
  return (
    <div
      className={`w-full px-4 py-4  ${style} mt-2 flex flex-col items-center justify-center rounded-sm border-[.1rem] ${disable ? 'bg-gray-400 animate-pulse' : ' border-black/10 '} cursor-pointer`}
      onClick={onHandleOrder}
    >
      <button
        className={`uppercase  font-semibold tracking-widest cursor-pointer w-full select-none ${textSize}`}
        type={type}
        disabled={disable}
      >
        {title}
      </button>
    </div>
  );
}

export default Button;
