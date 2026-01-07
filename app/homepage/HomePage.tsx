import { useQuery } from "@tanstack/react-query"
import FooterComponent from "./components/FooterComponent"
import HeaderComponent from "./components/HeaderComponent"
import HeroComponent from "./components/HeroComponent"
import PricingComponent from "./components/PricingComponent"
import StatisticComponent from "./components/StatisticComponent"

const HomePage = () => {
    const { isLoading, data, error, refetch} = useQuery({
        queryKey: ["getHomeData"],
        queryFn: async () => {
            const response = await fetch("https://dummyjson.com/products");
            return response.json();
        },

        staleTime: 10000, // 10 seconds
        //refetchOnWindowFocus: false, // refetch data on window focus
    })
    return (
        <div>
            {/* {isLoading ? "Loading..." : "Fetch Homepage Data" }
            {error ? <p>Error fetching data</p> : null}
            {data ? <p>{JSON.stringify(data)}</p> : null}

            <button className="btn btn-primary" onClick={() => refetch()}>Refetch</button> */}

            <HeaderComponent />
            <HeroComponent />
            <StatisticComponent />
            <PricingComponent />
            <FooterComponent />
        </div>
    )
}

export default HomePage
