"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const SearchBar = () => {
  const router = useRouter();

  const handleSearch = (e: React.FocusEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;

    if (name) {
      router.push(`/list?name=${name}`);
    }
  };

  return (
    <form
      action=""
      className="flex p-2.5 ring-1 ring-gray-200 items-center rounded-md mr-15"
      onSubmit={handleSearch}
    >
      <input
        type="text"
        name="name"
        placeholder="Search"
        className="outline-0 border-r-2 border-gray-200 mr-1 md:w-60"
      />
      <button className="cursor-pointer">
        <Image
          src="/search_icon.svg"
          alt="search-icon"
          width={24}
          height={24}
        />
      </button>
    </form>
  );
};

export default SearchBar;
