"use client";

import { useEffect, useState } from "react";
import { Search } from "feather-icons-react";
import { toLower, formatPhoneNumber } from "./utils";
import { SpecialtyPill } from "./components/SpecialtyPill";
import { specialties } from "./utils";

type Advocate = {
  id: number;
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
};

export default function Home() {
  const [advocates, setAdvocates] = useState([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    console.log("fetching advocates...");
    fetch("/api/advocates").then((response) => {
      response.json().then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      });
    });
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const search = e.target.value;
    setSearchTerm(search);

    console.log("filtering advocates...", search);
    const filteredAdvocates = advocates.filter((advocate: Advocate) => {
      return (
        toLower(advocate.firstName).includes(toLower(search)) ||
        toLower(advocate.lastName).includes(toLower(search)) ||
        toLower(advocate.city).includes(toLower(search)) ||
        toLower(advocate.degree).includes(toLower(search)) ||
        advocate.specialties.includes(toLower(search)) ||
        advocate.yearsOfExperience.toString().includes(toLower(search))
      );
    });

    console.log(filteredAdvocates);

    setFilteredAdvocates(filteredAdvocates);
  };

  const onClick = () => {
    console.log(advocates);
    setSearchTerm("");
    setFilteredAdvocates(advocates);
  };

  const selectSpecialty = (specialty: string) => {
    console.log("specialty pill clicked: ", specialty);
    const filteredAdvocates = advocates.filter((advocate: Advocate) => {
      return advocate.specialties.includes(specialty);
    });
    setFilteredAdvocates(filteredAdvocates);
    setSearchTerm("");
  };

  const formatSpecialties = (specialties: string[]) => {
    return specialties.sort().map((specialty: string, index: number) => {
      return (
        <SpecialtyPill
          key={index}
          specialty={specialty}
          onClick={selectSpecialty}
        />
      );
    });
  };

  return (
    <main className="container mx-auto">
      <header className="flex flex-row items-center justify-start mb-6 mt-2 bg-blue-100 p-4 rounded-lg">
        <h1 className="text-xl font-semibold">Solace Advocates</h1>
      </header>
      <div className="flex flex-row gap-2 items-center mb-4">
        <div className="border border-gray-300 rounded-lg px-4 py-2 flex flex-row gap-2 items-center focus-within:ring-2 focus-within:ring-blue-300">
          <label htmlFor="search-box">
            <Search className="w-4 h-4" />
          </label>
          <input
            id="search-box"
            placeholder="Search advocates..."
            type="text"
            value={searchTerm}
            className="border-none outline-none flex-grow"
            onChange={onChange}
          />
        </div>
        <button
          className="flex px-4 py-2 bg-blue-100 rounded-lg hover:bg-blue-300"
          onClick={onClick}
        >
          Reset Search
        </button>
      </div>
      <div className="overflow-hidden rounded-xl ring-1 ring-gray-300 bg-white">
        <table className="min-w-full table-fixed">
          <thead className="bg-blue-100">
            <tr className="text-left font-semibold text-gray-700">
              <th className="table-cell">First Name</th>
              <th className="table-cell">Last Name</th>
              <th className="table-cell">City</th>
              <th className="table-cell">Degree</th>
              <th className="table-cell w-1/3">Specialties</th>
              <th className="table-cell">Years of Experience</th>
              <th className="table-cell">Phone Number</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdvocates.map((advocate: Advocate) => {
              return (
                <tr
                  className="even:bg-blue-50"
                  key={`${advocate.firstName} ${advocate.lastName}`}
                >
                  <td className="table-cell">{advocate.firstName}</td>
                  <td className="table-cell">{advocate.lastName}</td>
                  <td className="table-cell">{advocate.city}</td>
                  <td className="table-cell">{advocate.degree}</td>
                  <td className="table-cell">
                    {formatSpecialties(advocate.specialties)}
                  </td>
                  <td className="table-cell">{advocate.yearsOfExperience}</td>
                  <td className="table-cell">
                    {formatPhoneNumber(advocate.phoneNumber)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
