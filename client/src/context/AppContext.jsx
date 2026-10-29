import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

export const AppContext = createContext()

export const AppProvider = ({ children }) => {

    const navigate = useNavigate()
    const currency = import.meta.env.VITE_CURRENCY

    const [token, setToken] = useState(null)
    const [user, setUser] = useState(null)
    const [isOwner, setIsOwner] = useState(false)
    const [showLogin, setShowLogin] = useState(false)
    const [pickupDate, setPickupDate] = useState("")
    const [returnDate, setReturnDate] = useState("")

    const [cars, setCars] = useState([])

    const [isMainOwner, setIsMainOwner] = useState(false);
    const [authLoading, setAuthLoading] = useState(true);


    const fetchUser = async () => {
        try {
            const { data } = await axios.get("/api/user/data");

            if (data.success) {
                setUser(data.user);
                setIsOwner(data.user.role === "owner");
                setIsMainOwner(data.user._id === import.meta.env.VITE_MAIN_OWNER_ID);
            } else {
                setUser(null);
                setIsOwner(false);
                setIsMainOwner(false);
            }
        } catch (error) {
            setUser(null);
            setIsOwner(false);
            setIsMainOwner(false);
            toast.error(error.message);
        } finally {
            setAuthLoading(false);
        }
    };



    // fetch all cars from server
    const fetchCars = async () => {
        try {
            const {data} = await axios.get("/api/user/cars")

            if (data.success){
                setCars(data.cars)
            }
            else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


    // function to log out the user
    const logout = () => {
        localStorage.removeItem("token")
        setToken(null)
        setUser(null)
        setIsOwner(false)
        axios.defaults.headers.common["Authorization"] = ""
        toast.success("You have been logged out")
    }


    // retrive the token from local storage
    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        setToken(savedToken);

        if (!savedToken) {
            setAuthLoading(false);
        }

        fetchCars();
    }, []);
    
    
    // retrive the user data when token is available
    useEffect(() => {
        if(token) {
            axios.defaults.headers.common['Authorization'] = `${token}`
            fetchUser()
        }
    }, [token])


    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner,
        setIsOwner,
        showLogin,
        setShowLogin,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        cars,
        setCars,
        fetchUser,
        fetchCars,
        logout,
        isMainOwner,
        authLoading,
    }

    return (<AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>)
}

export const useAppContext = () => {
    return useContext(AppContext)
}