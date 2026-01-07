import { ArrowRight, Layers } from "lucide-react"

const HeaderComponent = () => {
  return (
    <div>
      <header className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a href="" className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <Layers className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" />

            <span className="ml-3 text-xl">Tailblocks</span>
          </a>

          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
            <ul className="flex">
              <li><a href="/" className="mr-5 hover:text-gray-900">Home</a></li>
              <li><a href="/about" className="mr-5 hover:text-gray-900">About</a></li>
              <li><a href="/contact" className="mr-5 hover:text-gray-900">Contact</a></li>
              <li><a href="" className="mr-5 hover:text-gray-900">Fourth Link</a></li>

            </ul>

          </nav>

          <button className="inline-flex items-center bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0">
            Button
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </header>
    </div>
  )
}

export default HeaderComponent
