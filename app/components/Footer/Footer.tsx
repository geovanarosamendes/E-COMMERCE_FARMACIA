"use client";
import { getImagePath } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";


// MIDDLE LINKS DATA
interface ProductType {
  id: number;
  link: string[];
}

const products: ProductType[] = [
  {
    id: 1,
    link: ["Início", "Modelos", "Contato"],
  },
  {
    id: 2,
    link: ["Dúvidas", "Sobre Nós", "Projetos"],
  },
];

const footer = () => {
  return (
    <div className="bg-footer -mt-40">
      <div className="mx-auto max-w-2xl pt-48 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="my-24 grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8">
          {/* COLUMN-1 */}

          <div className="col-span-4 md:col-span-12 lg:col-span-4">
            <img
              src={getImagePath("/logo/Logo.png")}
              alt="logo"
              className="pb-8 w-40 h-16 bt-8" 
            />
            <div className="flex gap-4">
              <Link
                href="#!"
                onClick={(e) => e.preventDefault()}
                className="footer-fb-icons"
              >
                <Image
                  src={getImagePath("/footer/facebook.svg")}
                  alt="facebook"
                  width={15}
                  height={10}
                  
                />
              </Link>
              <Link
                href="https://www.instagram.com/orbit.tech_estudio?igsh=enFlMjNkMzN6emls&utm"
                onClick={(e) => e.preventDefault()}
                className="footer-icons"
              >
                <Image
                  src={getImagePath("/footer/instagram.svg")}
                  alt="instagram"
                  width={20}
                  height={20}
                />
              </Link>
            </div>
          </div>

          {/* CLOUMN-2/3 */}

          {products.map((product) => (
            <div
              key={product.id}
              className="group relative col-span-2 md:col-span-4 lg:col-span-2"
            >
              <ul>
                {product.link.map((link: string, index: number) => (
                  <li key={index} className="mb-5">
                    <Link
                      href="/"
                      className=" text-white text-sm font-normal mb-6 space-links"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* CLOUMN-4 */}

          <div className="col-span-4 md:col-span-4 lg:col-span-4 text-white">
            <div className="flex gap-2">
              <Image
                src={getImagePath("/footer/mask.svg")}
                alt="mask-icon"
                width={24}
                height={24}
              />
              <h5 className="text-white font-normal text-offwhite">
                Inhumas - GO, Brasil
              </h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Image
                src={getImagePath("/footer/telephone.svg")}
                alt="telephone-icon"
                width={24}
                height={24}
              />
              <h5 className="text-white font-normal text-offwhite">
                +55 62  9 94061075
              </h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Image
                src={getImagePath("/footer/email.svg")}
                alt="email-icon"
                width={24}
                height={24}
              />
              <h5 className="text-white font-normal text-offwhite">
                geovanamdeveloper@gmail.com
              </h5>
            </div>
          </div>
        </div>

        {/* All Rights Reserved */}

        <div className="py-10 lg:flex items-center justify-between border-t border-t-bordertop text-white">
          <h4 className="text-white text-sm text-center lg:text-start font-normal">
            @2025 Agency. All Rights Reserved by{" "}
            <Link href="#" target="_blank">
              {" "}
              Orbit Tech Agency.
            </Link>{" "}
            Developer: {" "}
            <Link href="" target="_blank">
              Geovana Rosa Mendes
            </Link>
          </h4>

          <div className="flex gap-5 mt-5 lg:mt-0 justify-center lg:justify-start">
            <h4 className="text-white text-sm font-normal">
              <a
                href="#!"
                onClick={(e) => e.preventDefault()}
                className="cursor-pointer"
              >
                Privacy policy
              </a>
            </h4>
            <div className="h-5 bg-bordertop w-0.5"></div>
            <h4 className="text-white text-sm font-normal">
              <a
                href="#!"
                onClick={(e) => e.preventDefault()}
                className="cursor-pointer"
              >
                Terms & conditions
              </a>
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default footer;
