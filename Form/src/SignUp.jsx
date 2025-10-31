import { useActionState} from "react";
import { NavLink } from "react-router";

export default function SingUp() {

    let [data, action, pending] = useActionState(formdata)

    function formdata(prevdata, forminput) {

        let name = forminput.get("name");
        let email = forminput.get("email");
        let phone = forminput.get("phone");
        let password = forminput.get("pass");
        console.log(name,email,password,phone)
        let regex = /[A-Z0-9]+$/i;

        if (name == '' || email == "" || password == "") {
            alert("Please fill all the input field")
        }
        else if (name.length > 10) {
            return { error1: "Please Enter only 10 character", name, email, password, phone }
        }
        else if (!email.endsWith("@gmail.com")) {
            return { error2: "Please Enter valid format ex:- john@gmail.com", name, email, password, phone }
        }
        else if (!regex.test(password)) {
            return { error3: "Please Enter only number or  character", name, email, password, phone }
        }
        else {
           
            return { message: "SuccessFully SignUp",diplay(){ alert(`
                   SuccessFully SignUp

                    Name       :${name}
                    Email      :${email}
                    Phone      :${phone}
                    PassWord   :${password}
                `)}, name, email, phone, password }
        }


    }


    return (
        <>
            <div className="main">
                <div className="center">
                    <form action={action}>
                        <div className="formbox">
                            <h2 className="title">SingUp</h2>
                            <div className="inputgrp">
                                <div className="input-field">
                                    <i class="fa-solid fa-circle-user"></i>
                                    <input type="text" placeholder="UserName...." name="name" />
                                </div>
                                  <div className="error">{data?.error1}</div>
                                <div className="input-field">
                                    <i class="fa-solid fa-envelope"></i>
                                    <input type="text" placeholder="Email...." name="email" />
                                    
                                </div>
                                <div className="error">{data?.error2}</div>
                                <div className="input-field phone">
                                    <i class="fa-solid fa-phone"></i>
                                    <input type="text" placeholder="Phone....." pattern="[6-9]{1}[0-9]{9}" name="phone" />
                                </div>
                                <div className="input-field ">
                                    <i class="fa-solid fa-key"></i>
                                    <input type="text" placeholder="Password....." name="pass" />
                                    
                                </div>
                                <div className="error">{data?.error3}</div>
                            </div>
                            <div className="nextroute">
                                <div>Do have an account?<NavLink className={"link"} to={"/login"}>Login</NavLink></div>
                            </div>
                            <div className="btn">
                                <button disabled={data?.error1 || data?.error2 || data?.error3} >SignUp</button>
                                <div className="error message">{data?.message?data?.diplay():null}{data?.message?data?.message:null}</div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
          
        </>
    )
}