import { Search } from "lucide-react";

export function SearchBar () { 
	return (
	    <div className="search-box">
        <Search className="search-icon" size={20} aria-hidden="true" />
        <input
          type="text"
          placeholder="Search your adventures"
          aria-label="Search your adventures"
        />
      </div>
	)
}