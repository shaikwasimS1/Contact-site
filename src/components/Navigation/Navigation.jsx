import style from "./Navigation.module.css"


const Navigation = () => {
    return (
        <>
            <nav>
                <div className="container">
                    <div className={style.navWrapper}>
                        <div className="logo">
                            <img src="/image/Frame 2 1.svg" alt="logo" />
                        </div>
                        <ul>
                            <li>
                                <a href="#">HOME</a>
                            </li>
                            <li>
                                <a href="#">ABOUT</a>
                            </li>
                            <li>
                                <a href="#">CONTACT</a>
                            </li>
                        </ul>
                    </div>
                </div>

            </nav>
        </>
    )
}

export default Navigation
