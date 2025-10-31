import { NavLink } from "react-router";

export default function SingIn() {
    return (
        <>
            <div className="main">
                <div className="center">
                    <form action="">
                        <div className="formbox">
                            <div className="title">SingIn</div>
                            <div className="inputgrp">
                                <div className="input-field">
                                    <i class="fa-solid fa-circle-user"></i>
                                    <input type="text" placeholder="UserName......" />
                                </div>
                                <div className="input-field">
                                    <i class="fa-solid fa-key"></i>
                                    <input type="password" placeholder="Password....." />
                                </div>
                            </div>
                            <div className="nextroute">
                                <span>Do have not any account?<NavLink className={'link'} to={"/signup"}>SignUp</NavLink></span>
                            </div>
                            <div className="btn">
                                <button>Login</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}