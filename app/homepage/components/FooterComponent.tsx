import { FacebookIcon, InstagramIcon, Layers, LinkedinIcon, TwitterIcon } from "lucide-react"

const array = [
  {
    id: 1,
    title: "Categories",
    list: ["First Link", "Second Link", "Third Link", "Fourth Link"]
  },
  {
    id: 2,
    title: "Categories",
    list: ["First Link", "Second Link", "Third Link", "Fourth Link"]
  },
  {
    id: 3,
    title: "Categories",
    list: ["First Link", "Second Link", "Third Link", "Fourth Link"]
  },
  {
    id: 4,
    title: "Categories",
    list: ["First Link", "Second Link", "Third Link", "Fourth Link"]
  },
]

const FooterComponent = () => {
  return (
    <div>
      <footer className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
          <div className="w-64 shrink-0 md:mx-0 mx-auto text-center md:text-left">
            <a href="#" className="flex title-font font-medium items-center md:justify-start justify-center text-gray-900">
              <Layers className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" />

              <span className="ml-3 text-xl">Tailblocks</span>
            </a>
            <p className="mt-2 text-sm text-gray-500">Air plant banjo lyft occupy retro adaptogen indego</p>
          </div>
          <div className="grow flex flex-wrap md:pl-20 -mb-10 md:mt-0 mt-10 md:text-left text-center">
            {array.map((item, index) => (
              <div key={index} className="lg:w-1/4 md:w-1/2 w-full px-4">
                <h1 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3 uppercase">
                  {item.title}
                </h1>

                <nav className="list-none mb-10">
                  {item.list.map((listItem, i) => (
                    <li key={i}>
                      <a href="">
                        {listItem}
                      </a>
                    </li>
                  ))}
                </nav>
              </div>
            ))}


          </div>
        </div>
        <div className="bg-gray-100">
          <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row">
            <p className="text-gray-500 text-sm text-center sm:text-left">© 2020 Tailblocks —
              <a href="https://twitter.com/knyttneve" rel="noopener noreferrer" className="text-gray-600 ml-1" target="_blank">@knyttneve</a>
            </p>
            <span className="inline-flex sm:ml-auto sm:mt-0 mt-2 justify-center sm:justify-start">
              <a href="#" className="text-gray-500">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href="#" className="ml-3 text-gray-500">
                <TwitterIcon className="w-5 h-5" />
              </a>
              <a href="#" className="ml-3 text-gray-500">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="ml-3 text-gray-500">
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default FooterComponent
