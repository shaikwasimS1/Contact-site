import style from "./Button.module.css"


const Button = ({isOutline,icon,text,onClick}) => {

  return (
    <>
        <button onClick={onClick} className={isOutline ? style.outlineBtn : style.primary}>        
           {icon}
           {text}
        </button>
    </>
  )
}

export default Button
