import React from 'react'
import Card from './components/Card.jsx'

function App() {
  const jobs = [
  {
    brandLogo: "https://cdn.vectorstock.com/i/1000v/47/20/google-logo-vector-50014720.jpg",
    company: "Google",
    posted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Senior",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_365zFOBN2Me9z7bPDM9PGZQVRKn2LI7hRPpB5V0mpQ&s&ec=121643124",
    company: "Apple",
    posted: "2 days ago",
    post: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Junior",
    pay: "$95/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQK2FoQfZyvKjlUXkXnt-slaenByT5p6DtR6shHJXrK9w&s&ec=121643124",
    company: "Meta",
    posted: "1 week ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Mid-level",
    pay: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/sHRT1m34TXNZG3NSmP39w9j1s9HlDCxXLGxZ-K4sFZs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/aWNvbnNjb3V0LmNv/bS9pY29uL2ZyZWUv/cG5nLTI1Ni9mcmVl/LWFtYXpvbi1sb2dv/LWljb24tc3ZnLWRv/d25sb2FkLXBuZy00/NDk3ODE2LnBuZz9m/PXdlYnAmdz0xMjg",
    company: "Amazon",
    posted: "3 days ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior",
    pay: "$130/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://fellowstudio.com/wp-content/uploads/2023/08/Netflix-Logo-2006-500x333-1.png",
    company: "Netflix",
    posted: "6 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Senior",
    pay: "$150/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://download.logo.wine/logo/Microsoft/Microsoft-Logo.wine.png",
    company: "Microsoft",
    posted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Mid-level",
    pay: "$115/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tesla_logo.png/1280px-Tesla_logo.png",
    company: "Tesla",
    posted: "1 day ago",
    post: "Frontend Engineer",
    tag1: "Contract",
    tag2: "Senior",
    pay: "$140/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://www.nvidia.com/content/dam/en-zz/Solutions/about-nvidia/logo-and-brand/nvidia-og-image-white-bg-1200x630.jpg",
    company: "NVIDIA",
    posted: "2 weeks ago",
    post: "AI Engineer",
    tag1: "Full-time",
    tag2: "Senior",
    pay: "$160/hr",
    location: "Bangalore, India"
  }
];
// console.log(jobs)
  return (
    <div className='parent'>
      {jobs.map(function(elem,id){
        return <div key={id}><Card brandLogo={elem.brandLogo} company={elem.company} posted={elem.posted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} /></div>
      })}
      
      
    </div>
  )
}
export default App