import js from '@eslint/js'
import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const [PasswordArray, setPasswordArray] = useState([])
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const ref = useRef()
    const passwordref = useRef()

    const getpassword = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)

    }
    useEffect(() => {
        {
            getpassword()
        }
    }, [])



    const showpassword = async () => {
        alert('Show the password')
        if (ref.current.src.includes("icons/eye.png")) {
            passwordref.current.type = "text"
            ref.current.src = "icons/hide.png"
        }
        else {
            ref.current.src = "icons/eye.png"
            passwordref.current.type = "password"
        }
    }
    const handlechange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const savepassword = async () => {

        if (form.site.length > 2 && form.username.length > 2 && form.password.length > 2) {
            await fetch("http://localhost:3000/", {
                method: "DELETE", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id:form.id })
            })
            setPasswordArray([...PasswordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", {
                method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ ...form, id: uuidv4() }),
            })
            // localStorage.setItem("passwords", JSON.stringify([...PasswordArray, { ...form, id: uuidv4() }]))
            setForm({ site: "", username: "", password: "" })
            toast('🦄 Saved Successfully', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        else {
            toast('🦄 Error: Password not Saved')
        }
    }
    const deletepassword = async (id) => {
        let c = confirm("Do you really want to delete this password")
        if (c) {
            setPasswordArray(PasswordArray.filter(item => item.id !== id))
            // setPasswordArray([...PasswordArray, { ...form, id: uuidv4() }])
            let res = await fetch("http://localhost:3000/", {
                method: "DELETE", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id })
            })
            // localStorage.setItem("passwords", JSON.stringify(PasswordArray.filter(item => item.id !== id)))
        }
        toast('🦄 Deleted Successfully', {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
    }

    const editpassword = (id) => {
        setForm({ ...PasswordArray.filter(item => item.id === id)[0], id: id })
        setPasswordArray(PasswordArray.filter(item => item.id !== id))

    }
    const copytext = (text) => {
        toast('🦄 Copy to clipboard', {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }
    return (
        <>
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"

            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>
            <div className='p-2 md:px-0 mycontainer min-h-[77.8vh]'>
                <h1 className='text-4xl text-center '>
                    <span className='text-green-500 font-bold'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-500 font-bold'>OP/&gt;</span>
                </h1>
                <p className='text-green-500 text-center text-lg'>Your own password Manager</p>
                <div className=' flex flex-col p-4 gap-4 space-y-4 items-center'>
                    <input onChange={handlechange} className=' border rounded-full border-green-900 px-2 py-1 w-full ' placeholder='Enter website URL' type="text" value={form.site} name="site" id="site" />
                    <div className='flex flex-col gap-8 md:flex-row md:gap-10 w-full justify-between'>
                        <input onChange={handlechange} className='border rounded-full border-green-900 px-2 py-1 w-full ' placeholder='Enter Username' type="text" value={form.username} name="username" id="username" />
                        <div className='relative '>
                            <input onChange={handlechange} ref={passwordref} className='border rounded-full border-green-900 px-2 py-1 w-full ' placeholder='Enter Password' type="password" value={form.password} name="password" id="password" />
                            <span className='absolute right-1 top-0 cursor-pointer' onClick={showpassword}>
                                <img ref={ref} className='p-1' width={35} src="icons/eye.png" alt="eye" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savepassword} className='text-center flex gap-3 font-semibold items-center justify-center bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/sbnjyzil.json"
                            trigger="hover"
                            style={{ "width": "24px", "height": "24px" }}>
                        </lord-icon>
                        Save</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-2'>Your Passwords</h2>
                    {PasswordArray.length === 0 && <div>No Passwords to show</div>}
                    {PasswordArray.length != 0 &&
                        <table className="table-auto w-full rounded-md overflow-hidden">
                            <thead className='bg-green-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>

                                </tr>
                            </thead>
                            <tbody className='bg-green-100' >
                                {PasswordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center '>
                                            <div className='flex justify-center items-center'>
                                                <a href={item.site} target="_blank">{item.site} </a>
                                                <div className='lordiconcopy size-7 cursor-pointer' onClick={() => { copytext(item.site) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/qzfzkbxi.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "21px", "paddingTop": "2px ", "paddingleft": "5px ", "transform": "scale(1.1)" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center '>
                                            <div className='flex justify-center items-center'>
                                                <span>{item.username}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copytext(item.username) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/qzfzkbxi.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "21px", "paddingTop": "2px ", "paddingleft": "5px ", "transform": "scale(1.1)" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className='flex justify-center items-center'>
                                                <span> {"*".repeat(item.password.length)}</span>
                                                <div className='lordiconcopy size-7 cursor-pointer ' onClick={() => { copytext(item.password) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/qzfzkbxi.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "21px", "paddingTop": "2px ", "paddingLeft": "5px ", "transform": "scale(1.1)" }}>
                                                    </lord-icon>
                                                </div>

                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <span className='cursor-pointer mx-2' onClick={() => { editpassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xuoapdes.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='cursor-pointer mx-2' onClick={() => { deletepassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/xyfswyxf.json"
                                                    trigger="hover"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>

                                })}

                            </tbody>
                        </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
