import React, { useState, useEffect } from 'react';

export default function App() {
  const [view, setView] = useState('signin');
  const [activeTab, setActiveTab] = useState('user');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showAllCampaigns, setShowAllCampaigns] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [activePage, setActivePage] = useState('home'); // home, duties, browse, orgDetail, eventDetail

  // Gallery
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);

  // Organization detail & join/donate
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [joinStep, setJoinStep] = useState(null); // null, 'rules', 'welcome'
  const [joinRulesAccepted, setJoinRulesAccepted] = useState(false);
  const [donateStep, setDonateStep] = useState(null); // null, 'form', 'thanks'
  const [donateForm, setDonateForm] = useState({ number: '', amount: '', pin: '' });
const [selectedDuty, setSelectedDuty] = useState(null);
  // Event detail
  const [selectedEvent, setSelectedEvent] = useState(null);
// My Events
const [joinedEvents, setJoinedEvents] = useState([]);
useEffect(() => {
  console.log("joinedEvents:", joinedEvents);
}, [joinedEvents]);
//reports
const [reports, setReports] = useState([
  {
    id: 1,
    volunteer: "Yeasin Usrat",
    title: "Food shortage",
    description: "Need more food packets for sector 4",
    status: "Pending"
  },
  {
    id: 2,
    volunteer: "Nayeem Uddin",
    title: "Medicine Requirement",
    description: "Urgent need for saline and basic first-aid kits",
    status: "In Progress"
  },
  {
    id: 3,
    volunteer: "Rafi Ahmed",
    title: "Water Scarcity",
    description: "Pure drinking water supply is running low",
    status: "Pending"
  },
  {
    id: 4,
    volunteer: "Afsana Khan",
    title: "Clothing Distribution",
    description: "Winter blankets successfully distributed to 50 families",
    status: "Completed"
  },
  {
    id: 5,
    volunteer: "Tazrin Sultana",
    title: "Shelter Management",
    description: "Temporary camp roof needs repair due to heavy rain",
    status: "Pending"
  },
  {
    id: 6,
    volunteer: "Arpa Rahman",
    title: "Blood Donation Camp",
    description: "Arranged an emergency O+ blood donor for a local patient",
    status: "Completed"
  },
  {
    id: 7,
    volunteer: "Rista Islam",
    title: "Rescue Operation",
    description: "Assisting a stranded family move to the flood shelter",
    status: "In Progress"
  },
  {
    id: 8,
    volunteer: "Mariam Begum",
    title: "Volunteers Needed",
    description: "Require 5 more volunteers to help with evening food packaging",
    status: "Pending"
  },
  {
    id: 9,
    volunteer: "Najib Ahsan",
    title: "Logistics Delay",
    description: "The transport truck is delayed due to traffic congestion",
    status: "In Progress"
  },
  {
    id: 10,
    volunteer: "Rihab Chowdhury",
    title: "Area Survey",
    description: "Completed initial damage assessment report for Ward 12",
    status: "Completed"
  }
]);

const ReportPage = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submitReport = () => {
    if (!title || !description) return;

    setReports(prev => [
      ...prev,
      {
        id: Date.now(),
        volunteer: currentUser.name,
        title,
        description,
        status: "Pending"
      }
    ]);

    alert("Report Submitted");

    setTitle('');
    setDescription('');
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">

      <h1 className="text-2xl font-black mb-6">
        Submit Report
      </h1>

      <input
        className="w-full border p-3 rounded-xl mb-4"
        placeholder="Report Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-3 rounded-xl mb-4"
        rows="5"
        placeholder="Describe your issue"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <button
        onClick={submitReport}
        className="px-6 py-3 bg-red-600 text-white rounded-xl"
      >
        Submit Report
      </button>

    </div>
  );
};

// Volunteer Participation

const [volunteers, setVolunteers] = useState([
  {
    id: 1,
    name: "Yeasin Usrat",
    email: "yeasin.usrat@gmail.com",
    bloodGroup: "A+",
    donation: 2500,
    phone: "01711223344"
  },
  {
    id: 2,
    name: "Nayeem Uddin",
    email: "nayeem.uddin@gmail.com",
    bloodGroup: "B+",
    donation: 1800,
    phone: "01822334455"
  },
  {
    id: 3,
    name: "Rafi Ahmed",
    email: "rafi.ahmed@gmail.com",
    bloodGroup: "O+",
    donation: 3000,
    phone: "01933445566"
  },
  {
    id: 4,
    name: "Afsana Khan",
    email: "afsana.khan@gmail.com",
    bloodGroup: "AB+",
    donation: 1200,
    phone: "01544556677"
  },
  {
    id: 5,
    name: "Tazrin Sultana",
    email: "tazrin.s@gmail.com",
    bloodGroup: "A-",
    donation: 2000,
    phone: "01655667788"
  },
  {
    id: 6,
    name: "Arpa Rahman",
    email: "arpa.rahman@gmail.com",
    bloodGroup: "O-",
    donation: 3500,
    phone: "01366778899"
  },
  {
    id: 7,
    name: "Rista Islam",
    email: "rista.islam@gmail.com",
    bloodGroup: "B-",
    donation: 1500,
    phone: "01777889900"
  },
  {
    id: 8,
    name: "Mariam Begum",
    email: "mariam.b@gmail.com",
    bloodGroup: "AB-",
    donation: 4000,
    phone: "01888990011"
  },
  {
    id: 9,
    name: "Najib Ahsan",
    email: "najib.ahsan@gmail.com",
    bloodGroup: "O+",
    donation: 2200,
    phone: "01999001122"
  },
  {
    id: 10,
    name: "Rihab Chowdhury",
    email: "rihab.c@gmail.com",
    bloodGroup: "A+",
    donation: 1700,
    phone: "01511224455"
  },
  {
    id: 11,
    name: "Yashfi Rahman",
    email: "yashfi.r@gmail.com",
    bloodGroup: "B+",
    donation: 2600,
    phone: "01622335566"
  },
  {
    id: 12,
    name: "Nixon Charles",
    email: "nixon.c@gmail.com",
    bloodGroup: "O+",
    donation: 1300,
    phone: "01333446677"
  },
  {
    id: 13,
    name: "Miraz Hossain",
    email: "miraz.h@gmail.com",
    bloodGroup: "AB+",
    donation: 2900,
    phone: "01744557788"
  },
  {
    id: 14,
    name: "Rifat Islam",
    email: "rifat.islam@gmail.com",
    bloodGroup: "A-",
    donation: 2100,
    phone: "01855668899"
  },
  {
    id: 15,
    name: "Akshay Das",
    email: "akshay.das@gmail.com",
    bloodGroup: "B-",
    donation: 3200,
    phone: "01966779900"
  },
  {
    id: 16,
    name: "Mansib Rahman",
    email: "mansib.r@gmail.com",
    bloodGroup: "O-",
    donation: 1100,
    phone: "01577880011"
  },
  {
    id: 17,
    name: "Imtiaz Ahmed",
    email: "imtiaz.a@gmail.com",
    bloodGroup: "A+",
    donation: 4500,
    phone: "01688991122"
  },
  {
    id: 18,
    name: "Mizanur Rahman",
    email: "mizan.r@gmail.com",
    bloodGroup: "B+",
    donation: 2300,
    phone: "01399002233"
  },
  {
    id: 19,
    name: "Eidde Hossain",
    email: "eidde.h@gmail.com",
    bloodGroup: "O+",
    donation: 1600,
    phone: "01712341234"
  },
  {
    id: 20,
    name: "Nahian Kamal",
    email: "nahian.kamal@gmail.com",
    bloodGroup: "AB+",
    donation: 3100,
    phone: "01812341234"
  },
  {
    id: 21,
    name: "Priya Das",
    email: "priya.das@gmail.com",
    bloodGroup: "A+",
    donation: 2700,
    phone: "01912341234"
  },
  {
    id: 22,
    name: "Tridha Roy",
    email: "tridha.roy@gmail.com",
    bloodGroup: "O-",
    donation: 5000,
    phone: "01512341234"
  },
  {
    id: 23,
    name: "Tasniya Akter",
    email: "tasniya.a@gmail.com",
    bloodGroup: "B+",
    donation: 1400,
    phone: "01612341234"
  },
  {
    id: 24,
    name: "Fahmida Yesmin",
    email: "fahmida.y@gmail.com",
    bloodGroup: "AB-",
    donation: 3800,
    phone: "01312341234"
  },
  {
    id: 25,
    name: "Mitu Akter",
    email: "mitu.akter@gmail.com",
    bloodGroup: "A-",
    donation: 1950,
    phone: "01755661122"
  },
  {
    id: 26,
    name: "Mun Islam",
    email: "mun.islam@gmail.com",
    bloodGroup: "O+",
    donation: 2400,
    phone: "01855662233"
  }
]);

// Donations
const [donations, setDonations] = useState([
  { donor: "Usrat", amount: 10560 },
  { donor: "Pookie", amount: 15100 },
  { donor: "Mihu", amount: 15100 },
  { donor: "Jerry", amount: 15100 },
  { donor: "Pitu", amount: 15100 },
  { donor: "Doreamon", amount: 15100 },
  { donor: "Nobita", amount: 15100 },
  { donor: "Shizuka", amount: 15100 },
  { donor: "Rafi", amount: 15100 },
  { donor: "Doreami", amount: 15100 },
  { donor: "Dekisugi", amount: 15100 }
]);
  // Events
  const [events, setEvents] = useState([
    { id: 101, title: 'Tree Plantation Drive', date: '2026-07-12', time: '09:00 AM', place: 'CRB Hills, Chittagong', requirements: 'Bring your own water bottle, comfortable shoes. Wear light clothing suitable for outdoor activity.', facilities: 'Free saplings, breakfast, participation certificate, group photo session.', description: 'Join us to plant 500+ native trees to combat urban heat islands and make our city greener. Together we can restore natural habitats and fight climate change one tree at a time.', color: 'bg-emerald-600' },
    { id: 102, title: 'National Youth Art Competition', date: '2026-08-05', time: '10:30 AM', place: 'District Shilpakala Academy, Chittagong', requirements: 'Bring your own paints and brushes. Art paper will be provided. All skill levels welcome.', facilities: 'Snacks, media coverage, cash prizes for top 3 winners, participation certificates.', description: 'A vibrant platform for young artists to showcase creative solutions to climate change through artwork. Express your vision and inspire the community.', color: 'bg-indigo-600' },
    { id: 103, title: 'Helping the Poor: Food & Eid Clothes', date: '2026-06-28', time: '04:00 PM', place: 'Agrabad Circle Hub, Chittagong', requirements: 'Empathy, willingness to assist with heavy boxes. No prior experience needed.', facilities: 'Volunteer t-shirt, evening snacks, travel allowance, recognition letter.', description: 'Distributing basic monthly food supplies and festive clothing packs to low-income and homeless families across the city.', color: 'bg-rose-600' },
    { id: 104, title: 'Educating Underprivileged Children Camp', date: '2026-07-19', time: '03:00 PM', place: 'Station Road Open Classroom, Chittagong', requirements: 'Basic command of English and Math, patience with young kids, friendly attitude.', facilities: 'Teaching materials supplied, mentoring certificates, refreshments.', description: 'Conducting open-air foundational literacy camps and distributing learning boxes to street children who lack access to formal education.', color: 'bg-amber-600' },
    { id: 105, title: 'Public Health & Safety Awareness Program', date: '2026-09-02', time: '11:00 AM', place: 'GEC Intersection Hub, Chittagong', requirements: 'Good communication skills, loud clear speaking voice, presentable appearance.', facilities: 'Megaphones supplied, identity badges, lunch boxes, transport support.', description: 'Distributing safety pamphlets and conducting live street demonstrations on sanitation protocols to raise public health awareness.', color: 'bg-cyan-600' },
    { id: 106, title: 'Beach Clean-Up Movement', date: '2026-10-10', time: '07:30 AM', place: "Sea Beach Main Point, Cox's Bazar", requirements: 'Gloves and garbage hooks will be provided. Wear comfortable footwear.', facilities: 'Transport support, hydration stations, ocean conservation badges, group meals.', description: "Removing plastic waste and debris along the shoreline and running public recycling awareness drills at Bangladesh's most iconic beach.", color: 'bg-teal-600' },
    { id: 107, title: 'Blood Donation Camp', date: '2026-08-20', time: '09:00 AM', place: 'Chittagong Medical College, Chittagong', requirements: 'Must be 18-60 years old, weight above 50kg, no recent illness or medication.', facilities: 'Health screening, refreshments, donor certificate, blood group card.', description: 'Saving lives one donation at a time. Join our blood donation drive and be a hero for patients in critical need across all hospitals.', color: 'bg-red-600' },
    { id: 108, title: 'Coastal Environment Survey Walk', date: '2026-11-15', time: '08:00 AM', place: 'Patenga Beach, Chittagong', requirements: 'Basic interest in environment, comfortable walking shoes, notebook for observations.', facilities: 'Survey kits, breakfast, transportation, research participation certificate.', description: 'Join environmental scientists to survey and document coastal ecosystem health, plastic pollution levels, and biodiversity along the shoreline.', color: 'bg-lime-600' },
  ]);

  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventFormData, setEventFormData] = useState({ title: '', date: '', time: '', place: '', requirements: '', facilities: '', description: '' });

  // Timer & celebration
  const [timerCount, setTimerCount] = useState(5);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationName, setCelebrationName] = useState('');

  const [selectedDistricts, setSelectedDistricts] = useState({
    Chittagong: true, Dhaka: true, Sylhet: true, Rajshahi: true,
    Khulna: false, Barisal: false, Rangpur: false, Mymensingh: false,
    Comilla: false, "Cox's Bazar": false, Narayanganj: false, Gazipur: false,
    Bogra: false, Jessore: false, Feni: false, Noakhali: false,
  });

  const [campaigns] = useState([
    { id: 1, title: 'Child & Old Age Care', district: 'Dhaka', category: 'Volunteers', fund: '৳45,200 funded', spots: '12 spots left', description: 'Providing shelter, medicine, and nutritional care to senior citizens and children in need across Bangladesh.', color: 'bg-red-500', history: 'Founded in 2015, Child & Old Age Care has served over 10,000 individuals. Operating 8 shelter homes in Dhaka division, the organization runs daily meal programs, medical check-ups, and emotional support programs. Over 500 active volunteers contribute monthly.' },
    { id: 2, title: 'LEO Club of Chittagong Karnaphuli Elite', district: 'Chittagong', category: 'Community', fund: '৳82,000 funded', spots: '25 spots left', description: 'Youth leadership initiative driving regional cleaning campaigns and community development.', color: 'bg-purple-500', history: 'Established in 2018 under Lions Clubs International, LEO Club CKE has completed 120+ community projects. The club focuses on environmental sustainability, youth empowerment, and disaster relief with over 200 active members in Chittagong.' },
    { id: 3, title: 'Mastul Foundation', district: 'Dhaka', category: 'Causes', fund: '৳1,20,500 funded', spots: 'Urgent Help', description: 'Running street schools and sustainable donation programs for underprivileged communities.', color: 'bg-blue-500', history: 'Mastul Foundation, started in 2012, has educated over 5,000 street children through mobile classrooms. With 15 active donation programs and a network of 1,200 donors, they operate food banks, skills training centers, and emergency relief across 6 districts.' },
    { id: 4, title: 'Jago Foundation', district: 'Rajshahi', category: 'Impact', fund: '৳3,40,000 funded', spots: '8 spots left', description: 'Providing tech-focused operational primary schooling frameworks across rural Bangladesh.', color: 'bg-pink-500', history: 'Jago Foundation was established in 2010 with a mission to bridge the digital divide. They have set up 45 computer labs in rural schools, trained 8,000+ students in digital literacy, and partnered with global tech companies to provide devices to underprivileged learners.' },
    { id: 5, title: 'Animal Rescuer', district: 'Chittagong', category: 'Projects', fund: '৳15,600 funded', spots: '5 open seats', description: 'A local network dedicated to treating wounded stray animals and promoting animal welfare.', color: 'bg-yellow-500', history: 'Animal Rescuer has been active since 2019, rescuing over 3,000 stray and injured animals in Chittagong. They operate a free veterinary clinic, run neutering programs, and conduct public education campaigns on responsible pet ownership and animal rights.' },
  ]);

  const galleryImages = [
    { id: 1, filename: '1.jpeg', title: 'Art Competition', desc: 'Young artists from across the region gather to express their creativity and showcase talent. This annual competition encourages artistic excellence and social awareness among youth.' },
    { id: 2, filename: '2.jpeg', title: 'Animal Feeding', desc: 'Dedicated volunteers go out every week to feed stray and hungry animals across the city. This program ensures no animal goes without nutrition and raises awareness about animal welfare.' },
    { id: 3, filename: '3.jpeg', title: 'Animal Care', desc: 'Our animal care team provides medical treatment, grooming, and rehabilitation to injured and abandoned animals. Free veterinary camps are organized regularly in partnership with local clinics.' },
    { id: 4, filename: '4.jpeg', title: 'Blood Test', desc: 'Free blood testing and health screening camps are organized for underprivileged communities. Volunteers and medical professionals work together to detect diseases early and provide referrals.' },
    { id: 5, filename: '5.jpeg', title: 'Vision Test', desc: 'Awareness Program for eye health reaching hundreds of citizens. Free vision screening camps provide eyeglasses to those in need and educate the public about preventable blindness causes.' },
    { id: 6, filename: '6.jpeg', title: 'Distribution Centers', desc: 'Organized distribution hubs ensure food, medicine, clothing, and relief goods reach the right families efficiently. Our logistics team tracks every item to maintain full transparency.' },
    { id: 7, filename: '7.jpeg', title: 'Ditch Cleaning', desc: 'Community volunteers clean drainage ditches and waterways to prevent flooding and disease. This environmental hygiene initiative keeps neighborhoods safe and reduces waterborne illnesses.' },
    { id: 8, filename: '8.jpeg', title: 'Tree Plantation', desc: 'Hundreds of native saplings are planted across urban heat zones, school grounds, and public parks. Our green initiative fights climate change and restores biodiversity in the city.' },
    { id: 9, filename: '9.jpeg', title: 'Education Camp', desc: 'Open-air classrooms bring literacy and numeracy lessons to street children who have no access to formal schooling. Volunteer teachers and learning kits are provided free of charge.' },
    { id: 10, filename: '10.jpeg', title: 'Helping People', desc: 'Direct community assistance programs deliver essential goods, emotional support, and services to vulnerable individuals. Our field teams reach remote areas to ensure nobody is left behind.' },
    { id: 11, filename: '11.jpeg', title: 'Food Distribution', desc: 'Hot meals and dry rations are distributed daily to homeless individuals, elderly residents, and flood-affected families. Our nutrition program has served over 50,000 meals this year.' },
    { id: 12, filename: '12.jpeg', title: 'Helping Poors', desc: 'Targeted support programs provide low-income families with food baskets, clothing, hygiene kits, and financial assistance. Every donation directly funds a family in need right here in Bangladesh.' },
  ];

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (storedToken && storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    let interval = null;
    if (isTimerActive && timerCount > 0) {
      interval = setInterval(() => setTimerCount(prev => prev - 1), 1000);
    } else if (isTimerActive && timerCount === 0) {
      setIsTimerActive(false);
      setShowCelebration(true);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timerCount]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleDistrictToggle = (d) => setSelectedDistricts({ ...selectedDistricts, [d]: !selectedDistricts[d] });

  // Sort events by date ascending
  const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
  const displayedEvents = showAllEvents ? sortedEvents : sortedEvents.slice(0, 3);

  // CRUD
  const openCreateModal = () => {
    setEditingEvent(null);
    setEventFormData({ title: '', date: '', time: '', place: '', requirements: '', facilities: '', description: '' });
    setIsEventFormOpen(true);
  };
  const openEditModal = (ev, e) => {
    e.stopPropagation();
    setEditingEvent(ev);
    setEventFormData({ title: ev.title, date: ev.date, time: ev.time, place: ev.place, requirements: ev.requirements, facilities: ev.facilities, description: ev.description });
    setIsEventFormOpen(true);
  };
  const handleSaveEvent = (e) => {
    e.preventDefault();
    if (editingEvent) {
      setEvents(events.map(item => item.id === editingEvent.id ? { ...item, ...eventFormData } : item));
      alert('Event updated successfully!');
    } else {
      const colors = ['bg-emerald-600', 'bg-blue-600', 'bg-purple-600', 'bg-cyan-600', 'bg-rose-600', 'bg-amber-600'];
      setEvents([...events, { id: Date.now(), ...eventFormData, color: colors[Math.floor(Math.random() * colors.length)] }]);
      alert('New event created successfully!');
    }
    setIsEventFormOpen(false);
  };
  const handleDeleteEvent = (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this event permanently?')) return;
    setEvents(events.filter(item => item.id !== id));
  };

const triggerApply = (userName, event) => {
  if (!event) {
    console.log("EVENT IS UNDEFINED");
    return;
  }

  setJoinedEvents(prev => {
    const exists = prev.find(
      e => e?.id === event.id
    );

    if (exists) return prev;

    return [...prev, event];
  });

  setCelebrationName(userName);

  setTimerCount(5);
  setIsTimerActive(true);
};
  const handleSignIn = (e) => {
    e.preventDefault();
    const userObj = { name: formData.email.split('@')[0], role: activeTab };
    localStorage.setItem('token', 'mock-token');
    localStorage.setItem('user', JSON.stringify(userObj));
    setCurrentUser(userObj);
    setIsLoggedIn(true);
    setFormData({ name: '', email: '', password: '' });
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setView('signin');
    setActivePage('home');
  };

  const filteredCampaigns = campaigns.filter(item => selectedDistricts[item.district]);
  const displayedCampaigns = showAllCampaigns ? filteredCampaigns : filteredCampaigns.slice(0, 5);

  // ============= PAGES =============

 const OrgDetailPage = ({ org }) => {
  if (!org) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-black text-red-600">
          Organization Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      <button
        onClick={() => {
          setActivePage('home');
          setSelectedOrg(null);
        }}
        className="text-xs font-bold text-emerald-800 mb-6 hover:underline"
      >
        ← Back to Organizations
      </button>

      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">

        <div className={`${org.color} h-40 flex items-center justify-center`}>
          <div className="text-white text-6xl font-black">
            {org.title?.[0]}
          </div>
        </div>

        <div className="p-8">

          <h1 className="text-3xl font-black text-gray-900 mb-3">
            {org.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">

            <span className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-bold">
              📍 {org.district}
            </span>

            <span className="bg-gray-100 px-3 py-1 rounded-lg text-xs font-bold">
              {org.category}
            </span>

            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg text-xs font-bold">
              {org.fund}
            </span>

          </div>

          <div className="mb-8">
            <h2 className="font-black text-lg mb-2">
              About Organization
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {org.description}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="font-black text-lg mb-2">
              History & Impact
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {org.history}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="font-black text-lg mb-2">
  Organization Events
</h2>

<p className="text-sm text-gray-500 mb-4">
  Total Events: {
    events.filter(
      e =>
        e.organization === org.title ||
        e.orgId === org.id
    ).length
  }
</p>

            <div className="space-y-3">

              {events
                .filter(
                  e =>
                    e.organization === org.title ||
                    e.orgId === org.id
                )
                .map(event => (
                  <div
                    key={event.id}
                    className="border rounded-xl p-4"
                  >
                    <h3 className="font-black">
                      {event.title}
                    </h3>

                    <p className="text-xs text-gray-500">
                      📅 {event.date}
                    </p>

                    <p className="text-xs text-gray-500">
                      📍 {event.place}
                    </p>
                  </div>
                ))}

            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-8">

            <h3 className="font-black mb-2">
              Reputation Score
            </h3>

            <p className="text-sm">
              ⭐⭐⭐⭐⭐ Trusted NGO
            </p>

            <p className="text-sm">
              👥 Active Volunteers: 500+
            </p>

            <p className="text-sm">
              🎯 Success Rate: 96%
            </p>

          </div>

          {currentUser?.role !== 'admin' && (
            <div className="flex gap-3">

              <button
                onClick={() => {
                  setJoinRulesAccepted(false);
                  setJoinStep('rules');
                }}
                className="px-6 py-3 bg-emerald-800 text-white rounded-xl font-black"
              >
                Join Organization
              </button>

              <button
                onClick={() => {
                  setDonateForm({
                    number: '',
                    amount: '',
                    pin: '',
                  });

                  setDonateStep('form');
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-black"
              >
                Donate Now
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
  const DutiesPage = () => (
  <div className="max-w-3xl mx-auto px-6 py-10">
    <h1 className="text-2xl font-black text-gray-900 mb-2">
      Volunteer Duties & Responsibilities
    </h1>

    <p className="text-xs text-gray-400 mb-8">
      All ChangeMakers volunteers are expected to uphold these duties with integrity and commitment.
    </p>

    {[
      {
        icon: '🤝',
        title: 'Community Engagement',
        desc: 'Actively participate in all assigned community programs and events. Represent ChangeMakers with professionalism and respect at all times during public-facing activities.'
      },
      {
        icon: '📋',
        title: 'Event Coordination',
        desc: 'Assist organizers in setting up, managing, and wrapping up events. Ensure all resources are distributed fairly and all participants are guided appropriately.'
      },
      {
        icon: '🌱',
        title: 'Environmental Stewardship',
        desc: 'Lead by example in protecting the environment. Minimize waste, promote recycling, and educate the public during environmental campaigns.'
      },
      {
        icon: '📚',
        title: 'Education Support',
        desc: 'Support literacy and skill development programs by guiding underprivileged children and adults with patience, empathy, and structured teaching methods.'
      },
      {
        icon: '❤️',
        title: 'Humanitarian Aid',
        desc: 'Assist in food distribution, clothing drives, and emergency relief with fairness and compassion. Ensure no eligible beneficiary is left without support.'
      },
      {
        icon: '📣',
        title: 'Awareness Campaigns',
        desc: 'Spread accurate information through public outreach drives. Uphold factual messaging and encourage civic participation in health, sanitation, and safety programs.'
      }
    ].map(d => (
      <div
        key={d.title}
        onClick={() => {
          setSelectedDuty(d);
          setActivePage('dutyDetail');
        }}
        className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm mb-4 flex gap-4 cursor-pointer hover:shadow-lg hover:border-emerald-200 transition-all"
      >
        <span className="text-2xl">{d.icon}</span>

        <div>
          <h3 className="text-sm font-black text-gray-900 mb-1">
            {d.title}
          </h3>

          <p className="text-xs text-gray-500 leading-relaxed">
            {d.desc}
          </p>

          <p className="mt-2 text-[10px] font-bold text-emerald-700">
            Click to view details →
          </p>
        </div>
      </div>
    ))}
  </div>
);

  const BrowsePage = () => (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-black text-gray-900 mb-2">Browse All Programs</h1>
      <p className="font-bold mb-4 text-emerald-700">
  Total Organizations: {campaigns.length}
</p>
      <p className="text-xs text-gray-400 mb-8">Explore all active social impact programs, causes, and volunteer opportunities across Bangladesh.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {campaigns.map(c => (
          <div key={c.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${c.color} flex items-center justify-center text-white font-black text-sm`}>{c.title[0]}</div>
              <div>
                <h3 className="text-sm font-black text-gray-900">{c.title}</h3>
                <span className="text-[10px] text-gray-400">📍 {c.district} · {c.category}</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-4">{c.description}</p>
            <div className="flex gap-2">
              <button onClick={() => { setSelectedOrg(c); setActivePage('orgDetail'); }} className="px-4 py-1.5 bg-gray-100 text-gray-800 font-bold text-xs rounded-lg hover:bg-gray-200">View Details</button>
              <button onClick={() => { setJoinRulesAccepted(false); setSelectedOrg(c); setJoinStep('rules'); }} className="px-4 py-1.5 bg-emerald-800 text-white font-bold text-xs rounded-lg hover:bg-emerald-900">Join</button>
              <button onClick={() => { setSelectedOrg(c); setDonateForm({ number: '', amount: '', pin: '' }); setDonateStep('form'); }} className="px-4 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700">Donate</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
const MyEventsPage = () => {
  const validEvents = joinedEvents.filter(
    event => event && typeof event === "object"
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
  <h1 className="text-2xl font-black">
    My Events
  </h1>

  <p className="text-gray-500 text-sm">
    Total Joined Events: {validEvents.length}
  </p>
</div>

        <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl font-bold text-sm">
          {validEvents.length} Joined
        </div>
      </div>

      {validEvents.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl shadow border text-center">
          <div className="text-5xl mb-3">📅</div>

          <h2 className="font-black text-lg mb-2">
            No Events Yet
          </h2>

          <p className="text-gray-500">
            You have not applied to any events.
          </p>
        </div>
      ) : (
        <div className="grid gap-5">
          {validEvents.map((event, index) => (
            <div
              key={event.id || index}
              className="bg-white p-6 rounded-2xl shadow border"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-lg font-black text-gray-900">
                    {event.title || "Untitled Event"}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {event.description || "No description"}
                  </p>
                </div>

                <button
                 onClick={() => {
  if (window.confirm("Cancel this event?")) {
    setJoinedEvents(prev =>
      prev.filter(e => e?.id !== event.id)
    );
  }
}}
                  className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700"
                >
                  Cancel
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs text-gray-400 mb-1">
                    Date
                  </p>

                  <p className="font-bold">
                    {event.date || "-"}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs text-gray-400 mb-1">
                    Time
                  </p>

                  <p className="font-bold">
                    {event.time || "-"}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl">
                  <p className="text-xs text-gray-400 mb-1">
                    Place
                  </p>

                  <p className="font-bold">
                    {event.place || "-"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const AdminReportsPage = () => (
  <div className="max-w-6xl mx-auto px-6 py-10">

    <h1 className="text-2xl font-black mb-3">
  Volunteer Participation
</h1>

<input
  type="text"
  placeholder="Search Volunteer..."
  className="w-full border p-3 rounded-xl mb-6"
/>
    <h2 className="text-xl font-bold mb-4">
      Total Reports: {reports.length}
    </h2>

    <table className="w-full bg-white rounded-xl shadow">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-3">Volunteer</th>
          <th className="p-3">Title</th>
          <th className="p-3">Status</th>
        </tr>
      </thead>

      <tbody>
        {reports.map(report => (
          <tr key={report.id}>
            <td className="p-3">{report.volunteer}</td>
            <td className="p-3">{report.title}</td>
            <td className="p-3">
  <span
    className={`px-3 py-1 rounded-full text-xs font-bold ${
      report.status === "Completed"
        ? "bg-green-100 text-green-700"
        : report.status === "In Progress"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }`}
  >
    {report.status}
  </span>
</td>
          </tr>
        ))}
      </tbody>
    </table>

  </div>
);
const DutyDetailPage = () => {
  if (!selectedDuty) return null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      <button
        onClick={() => {
          setActivePage('duties');
          setSelectedDuty(null);
        }}
        className="text-emerald-800 font-bold mb-6 hover:underline"
      >
        ← Back to Duties
      </button>

      <div className="bg-white rounded-3xl shadow-lg border p-8">

        <div className="text-6xl mb-4">
          {selectedDuty.icon}
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-4">
          {selectedDuty.title}
        </h1>

        <p className="text-gray-600 leading-relaxed mb-8">
          {selectedDuty.description}
        </p>

      </div>

    </div>
  );
};
const VolunteerParticipationPage = () => (
  <div className="max-w-5xl mx-auto px-6 py-10">

    <h1 className="text-2xl font-black mb-2">
      Volunteer Participation
      <div className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl inline-block mb-4 font-bold">
  {volunteers.length} Volunteers Registered
</div>
    </h1>

    <h2 className="text-lg font-bold mb-6">
      Total Volunteers: {volunteers.length}
    </h2>
<div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4 font-bold">
  Blood Donors Available
</div>
    <table className="w-full bg-white rounded-xl shadow">
      <thead>
  <tr className="bg-gray-100">
    <th className="p-3">Name</th>
    <th className="p-3">Email</th>
    <th className="p-3">Blood Group</th>
    <th className="p-3">Donation</th>
    <th className="p-3">Phone</th>
  </tr>
</thead>
      <tbody>
  {volunteers.map((v) => (
    <tr key={v.id}>
      <td className="p-3">{v.name}</td>
      <td className="p-3">{v.email}</td>
      <td className="p-3">{v.bloodGroup}</td>
      <td className="p-3">৳{v.donation}</td>
      <td className="p-3">{v.phone}</td>
    </tr>
  ))}
</tbody>
    </table>

  </div>
);
const DonationPage = () => {

  const total = donations.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      <h1 className="text-2xl font-black mb-2">
  Donations
</h1>

<p className="font-bold mb-4">
  Donation Records: {donations.length}
</p>

      <div className="bg-emerald-100 p-4 rounded-xl mb-6">
        <h2 className="font-black">
  Total Funds: ৳{total}
</h2>

<p className="text-sm mt-2">
  ✅ Funds Successfully Collected
</p>
      </div>

      <table className="w-full bg-white rounded-xl shadow">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Donor</th>
            <th className="p-3">Amount</th>
          </tr>
        </thead>

        <tbody>
          {donations.map((d, index) => (
            <tr key={index}>
              <td className="p-3">{d.donor}</td>
              <td className="p-3">৳{d.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={() => alert("Withdrawal Request Sent To bKash")}
        className="mt-6 px-6 py-3 bg-pink-600 text-white rounded-xl"
      >
        Withdraw via bKash
      </button>

    </div>
  );
};
  return (
    <div className="min-h-screen flex flex-col bg-[#fffbf7]">

      {/* NAVBAR */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center cursor-pointer select-none" onClick={() => { setActivePage('home'); setSelectedOrg(null); setSelectedEvent(null); }}>
            <span className="text-xl font-black text-black">Change</span>
            <span className="text-xl font-black text-red-600">Makers</span>
          </div>
          <div className="flex items-center gap-5">
            {isLoggedIn && (
              <>
                <button onClick={() => { setActivePage('home'); setSelectedOrg(null); }} className={`text-xs font-bold pb-1 ${activePage === 'home' ? 'text-emerald-800 border-b-2 border-emerald-800' : 'text-gray-500 hover:text-gray-800'}`}>Home</button>
                <button onClick={() => setActivePage('duties')} className={`text-xs font-bold pb-1 ${activePage === 'duties' ? 'text-emerald-800 border-b-2 border-emerald-800' : 'text-gray-500 hover:text-gray-800'}`}>Duties</button>
                <button
  onClick={() => setActivePage('browse')}
  className={`text-xs font-bold pb-1 ${
    activePage === 'browse'
      ? 'text-emerald-800 border-b-2 border-emerald-800'
      : 'text-gray-500 hover:text-gray-800'
  }`}
>
  Browse
</button>

{currentUser?.role !== 'admin' && (
  <>
    <button
      onClick={() => setActivePage('myEvents')}
      className={`text-xs font-bold pb-1 ${
        activePage === 'myEvents'
          ? 'text-emerald-800 border-b-2 border-emerald-800'
          : 'text-gray-500 hover:text-gray-800'
      }`}
    >
      My Events
    </button>

    <button
      onClick={() => setActivePage('report')}
      className={`text-xs font-bold pb-1 ${
        activePage === 'report'
          ? 'text-emerald-800 border-b-2 border-emerald-800'
          : 'text-gray-500 hover:text-gray-800'
      }`}
    >
      Report
    </button>
  </>
)}

{currentUser?.role === 'admin' && (
  <>
    <button
      onClick={() => setActivePage('volunteers')}
      className="text-xs font-bold"
    >
      Volunteer Participation
    </button>

    <button
      onClick={() => setActivePage('donations')}
      className="text-xs font-bold"
    >
      Donations
    </button>
    <button
  onClick={() => setActivePage('adminReports')}
  className="text-xs font-bold"
>
  Reports
</button>
  </>
)}
</>
)}
            {isLoggedIn && (
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <span className="text-xs font-black text-gray-700 uppercase bg-gray-100 px-2.5 py-1 rounded-md">
                  Welcome, {currentUser?.name}
                </span>
                <button onClick={handleLogout} className="text-xs font-bold text-red-600 hover:underline">Logout</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {!isLoggedIn ? (
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100/50">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-black text-gray-900 mb-1">Good to see you again</h1>
              <p className="text-xs text-gray-400">Select identity module to operate workspace nodes.</p>
            </div>
            <div className="flex bg-gray-100 rounded-lg p-0.5 max-w-[140px] mx-auto mb-6">
              <button type="button" onClick={() => setActiveTab('user')} className={`flex-1 text-[11px] font-bold py-1.5 rounded-md transition-all ${activeTab === 'user' ? 'bg-white text-emerald-800 shadow-sm' : 'text-gray-400'}`}>User</button>
              <button type="button" onClick={() => setActiveTab('admin')} className={`flex-1 text-[11px] font-bold py-1.5 rounded-md transition-all ${activeTab === 'admin' ? 'bg-white text-emerald-800 shadow-sm' : 'text-gray-400'}`}>Admin</button>
            </div>
            <form className="space-y-4" onSubmit={handleSignIn}>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Email Address</label>
                <input type="email" required name="email" value={formData.email} onChange={handleChange} placeholder="test@changemakers.com" className="w-full px-3 py-2.5 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Password</label>
                <input type="password" name="password" required value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-3 py-2.5 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <button type="submit" className="w-full py-3 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 shadow-md">
                Sign In as {activeTab === 'admin' ? 'System Admin' : 'Regular User'}
              </button>
            </form>
          </div>
        </div>
        ) : activePage === 'report' ? (
  <ReportPage />
  ) : activePage === 'adminReports' ? (
  <AdminReportsPage />
) : activePage === 'myEvents' ? (
  <MyEventsPage />
) : activePage === 'volunteers' ? (
  <VolunteerParticipationPage />
) : activePage === 'donations' ? (
  <DonationPage />
) : activePage === 'duties' ? (
  <DutiesPage />
) : activePage === 'dutyDetail' ? (
  <DutyDetailPage />
) : activePage === 'browse' ? (
  <BrowsePage />
) : activePage === 'orgDetail' ? (
  <OrgDetailPage org={selectedOrg} />
) : activePage === 'eventDetail' && selectedEvent ? (
          /* EVENT DETAIL PAGE */
          <div className="max-w-3xl mx-auto px-6 py-10 w-full">
            <button onClick={() => { setActivePage('home'); setSelectedEvent(null); }} className="text-xs font-bold text-emerald-800 mb-6 flex items-center gap-1 hover:underline">← Back to Events</button>
            <div className={`w-14 h-14 rounded-2xl ${selectedEvent.color} flex items-center justify-center text-white text-2xl font-black mb-4`}>{selectedEvent.title[0]}</div>
            <h1 className="text-2xl font-black text-gray-900 mb-3 leading-tight">{selectedEvent.title}</h1>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">{selectedEvent.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">📅 Date</span>
                <span className="text-sm font-black text-gray-800">{selectedEvent.date}</span>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">⏰ Time</span>
                <span className="text-sm font-black text-gray-800">{selectedEvent.time}</span>
              </div>
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                <span className="block text-[10px] font-bold text-orange-700 uppercase mb-1">📍 Location</span>
                <span className="text-sm font-black text-orange-900">{selectedEvent.place}</span>
              </div>
            </div>
            <div className="bg-red-50/50 border border-red-100 rounded-2xl p-5 mb-4">
              <h3 className="text-xs font-black text-gray-700 uppercase mb-2">📋 Requirements</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{selectedEvent.requirements}</p>
            </div>
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 mb-6">
              <h3 className="text-xs font-black text-gray-700 uppercase mb-2">🎁 Facilities & Provisions</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{selectedEvent.facilities}</p>
            </div>
           {currentUser?.role !== 'admin' && (
  <button
    onClick={() =>
      triggerApply(currentUser?.name,
        selectedEvent
      )
    }
    className="w-full py-3 bg-emerald-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-emerald-900"
  >
    Apply Now
  </button>
)}
          </div>
        ) : (
          /* HOME DASHBOARD */
          <div className="flex-1 flex flex-col">

            {/* SECTION 1: ORGANIZATIONS */}
            <div className="max-w-7xl mx-auto w-full px-6 py-8 flex flex-col md:flex-row gap-8">
              <aside className="w-full md:w-64 shrink-0">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                  <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100">Filter Districts</h2>
                  <div className="space-y-3">
                    {Object.keys(selectedDistricts).map(dist => (
                      <label key={dist} className="flex items-center gap-3 cursor-pointer select-none text-xs font-bold text-gray-600 hover:text-black">
                        <input type="checkbox" checked={selectedDistricts[dist]} onChange={() => handleDistrictToggle(dist)} className="w-4 h-4 rounded text-emerald-600 border-gray-300" />
                        {dist}
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              <main className="flex-1">
                <div className="mb-6">
                  <h2 className="text-xl font-black text-gray-900 tracking-tight">Active Social Impact Framework</h2>
                  <p className="text-xs text-gray-400 font-medium">Verified operating baseline systems and NGO profiles across division limits.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedCampaigns.map(camp => (
                    <div key={camp.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold text-gray-400">📍 {camp.district}</span>
                          <span className="text-[10px] font-bold text-gray-500 uppercase">{camp.category}</span>
                        </div>
                        <h3 className="text-sm font-black text-gray-900 mb-2">{camp.title}</h3>
                        <p className="text-[11px] text-gray-400 font-medium line-clamp-2 mb-4">{camp.description}</p>
                      </div>
                      <div className="pt-3 border-t border-gray-50">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{camp.fund}</span>
                          <span className="text-[10px] text-gray-400">{camp.spots}</span>
                        </div>
                        <div className="flex gap-2 mt-2">
                          <button onClick={() => { setSelectedOrg(camp); setActivePage('orgDetail'); }} className="flex-1 text-[10px] font-black uppercase text-gray-700 bg-gray-100 px-2 py-1.5 rounded-lg hover:bg-gray-200">
                            Details
                          </button>
                          {currentUser?.role !== 'admin' && (
                            <>
                              <button onClick={() => { setJoinRulesAccepted(false); setSelectedOrg(camp); setJoinStep('rules'); }} className="flex-1 text-[10px] font-black uppercase text-white bg-emerald-800 px-2 py-1.5 rounded-lg hover:bg-emerald-900">
                                Join
                              </button>
                              <button onClick={() => { setSelectedOrg(camp); setDonateForm({ number: '', amount: '', pin: '' }); setDonateStep('form'); }} className="flex-1 text-[10px] font-black uppercase text-white bg-blue-600 px-2 py-1.5 rounded-lg hover:bg-blue-700">
                                Donate
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredCampaigns.length > 5 && (
                  <div className="mt-6 text-center">
                    <button onClick={() => setShowAllCampaigns(!showAllCampaigns)} className="px-6 py-2.5 bg-white border border-gray-200 text-xs font-black text-gray-700 rounded-xl shadow-sm hover:bg-gray-50">
                      {showAllCampaigns ? 'See Less ↑' : `See More (${filteredCampaigns.length - 5} more) ↓`}
                    </button>
                  </div>
                )}
              </main>
            </div>

            {/* SECTION 2: GALLERY */}
            <section className="bg-emerald-50/40 border-t border-b border-emerald-100/60 py-12">
              <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2 mb-6">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                  Live Platform Operations Gallery
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {galleryImages.map(img => (
                    <div key={img.id} onClick={() => setSelectedGalleryImage(img)} className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition">
                      <div className="overflow-hidden rounded-xl bg-gray-100 aspect-video mb-2">
                        <img src={`/${img.filename}`} alt={img.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" onError={e => { e.target.src = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400'; }} />
                      </div>
                      <h4 className="text-[11px] font-black text-gray-900 truncate">{img.title}</h4>
                      <p className="text-[10px] text-gray-400 line-clamp-1 font-medium">{img.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SECTION 3: UPCOMING EVENTS */}
            <section className="max-w-7xl mx-auto w-full px-6 py-12 border-t border-gray-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                  <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-md uppercase tracking-wider">Dashboard Module</span>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight mt-1">Upcoming Milestone Events</h2>
                  <p className="text-xs text-gray-400">
                    {currentUser?.role === 'admin'
                      ? '🛡️ Admin view: Create, edit, or delete events below.'
                      : '👥 Click any event card to view full details and apply.'}
                  </p>
                </div>
                {currentUser?.role === 'admin' && (
                  <button onClick={openCreateModal} className="bg-emerald-800 text-white font-black text-xs px-5 py-3 rounded-xl shadow-md hover:bg-emerald-900 transition flex items-center gap-2 self-start md:self-auto">
                    ✨ + Create New Event
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedEvents.map(ev => (
                  <div
                    key={ev.id}
                    onClick={() => { if (currentUser?.role !== 'admin') { setSelectedEvent(ev); setActivePage('eventDetail'); } }}
                    className={`bg-white rounded-2xl border border-gray-100 p-6 shadow-sm transition relative flex flex-col justify-between ${currentUser?.role !== 'admin' ? 'cursor-pointer hover:shadow-md hover:border-emerald-100' : ''}`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-md">📅 {ev.date}</span>
                        <span className="text-[10px] font-black text-gray-400 uppercase">⏰ {ev.time}</span>
                      </div>
                      <h3 className="text-base font-black text-gray-900 mb-2 leading-snug">{ev.title}</h3>
                      <p className="text-xs text-gray-500 font-medium line-clamp-2 mb-4">{ev.description}</p>
                      <div className="text-[11px] text-gray-400 space-y-1 mb-4 bg-gray-50/50 p-2.5 rounded-xl border border-gray-100">
                        <div className="truncate"><strong>📍 Location:</strong> {ev.place}</div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                      {currentUser?.role === 'admin' ? (
                        <div className="flex items-center gap-2 w-full justify-end">
                          <button onClick={e => openEditModal(ev, e)} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-100">Edit</button>
                          <button onClick={e => handleDeleteEvent(ev.id, e)} className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-lg hover:bg-red-100">Delete</button>
                        </div>
                      ) : (
                        <button onClick={e => {
  e.stopPropagation();

  triggerApply(
    currentUser?.name,
    ev
  );
}} className="w-full py-2 bg-emerald-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow hover:bg-emerald-900">
                          Apply Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button onClick={() => setShowAllEvents(!showAllEvents)} className="px-6 py-2.5 bg-white border border-gray-200 text-xs font-black text-gray-700 rounded-xl shadow-sm hover:bg-gray-50">
                  {showAllEvents ? 'See Less ↑' : `See More Events (${sortedEvents.length - 3} more) ↓`}
                </button>
              </div>
            </section>
          </div>
        )}

      {/* ===== MODALS ===== */}

      {/* GALLERY ZOOM */}
      {selectedGalleryImage && (
  <div
    className="fixed inset-0 z-[200] bg-white/95 flex items-center justify-center p-4"
    onClick={() => setSelectedGalleryImage(null)}
  >
    <div
      className="relative w-full h-full flex items-center justify-center"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close Button */}
      <button
        onClick={() => setSelectedGalleryImage(null)}
        className="absolute top-4 right-4 z-10 bg-white text-black w-10 h-10 rounded-full font-bold shadow-lg"
      >
        ✕
      </button>

      {/* Full Image */}
      <img
        src={`/${selectedGalleryImage.filename}`}
        alt={selectedGalleryImage.title}
        className="max-w-full max-h-[90vh] object-contain rounded-xl"
      />
    </div>
  </div>
)}

      {/* JOIN RULES MODAL */}
      {joinStep === 'rules' && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 bg-emerald-50/30">
              <h2 className="text-lg font-black text-gray-900">Rules & Regulations</h2>
              <p className="text-xs text-gray-400 mt-1">{selectedOrg?.title}</p>
            </div>
            <div className="p-6 space-y-3 max-h-[55vh] overflow-y-auto">
              {[
                'Volunteers must attend all assigned events punctually and inform coordinators in advance if unable to participate.',
                'Respectful and professional conduct is mandatory toward all beneficiaries, fellow volunteers, and organization staff.',
                'Confidential information about beneficiaries and internal operations must not be shared outside the organization.',
                'Volunteers must complete any required training or orientation sessions before participating in field activities.',
                'Personal social media posts about events must be approved by the organization\'s communications team before publishing.',
                'All volunteers are expected to represent ChangeMakers\' values of empathy, integrity, and inclusivity at all times.',
                'Misuse of organizational resources or violations of ethical conduct will result in immediate membership termination.',
              ].map((rule, i) => (
                <div key={i} className="flex gap-3 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <span className="font-black text-emerald-700 shrink-0">{i + 1}.</span>
                  <span>{rule}</span>
                </div>
              ))}
              <label className="flex items-start gap-3 cursor-pointer mt-4 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                <input type="checkbox" checked={joinRulesAccepted} onChange={e => setJoinRulesAccepted(e.target.checked)} className="mt-0.5 w-4 h-4 rounded text-emerald-600" />
                <span className="text-xs font-bold text-emerald-800">I accept all the rules and regulations stated above, and I commit to upholding these responsibilities as a member of this organization.</span>
              </label>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setJoinStep(null)} className="px-4 py-2 text-xs font-bold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50">Cancel</button>
              <button disabled={!joinRulesAccepted} onClick={() => setJoinStep('welcome')} className={`px-5 py-2 text-xs font-black rounded-xl text-white transition ${joinRulesAccepted ? 'bg-emerald-800 hover:bg-emerald-900' : 'bg-gray-300 cursor-not-allowed'}`}>
                Confirm & Join
              </button>
            </div>
          </div>
        </div>
      )}

      {/* JOIN WELCOME MODAL */}
      {joinStep === 'welcome' && (
        <div className="fixed inset-0 z-[120] bg-emerald-900/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-emerald-100 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-teal-400 via-emerald-500 to-lime-400"></div>
            <span className="text-5xl block mb-4 animate-bounce">🎉</span>
            <h2 className="text-2xl font-black text-emerald-900 tracking-tight mb-2">Welcome, {currentUser?.name}!</h2>
            <p className="text-xs text-emerald-700 font-semibold mb-4 bg-emerald-50 py-2.5 px-4 rounded-xl inline-block">
              ✅ Membership Confirmed: {selectedOrg?.title}
            </p>
            <p className="text-xs text-gray-400 font-medium px-2 leading-relaxed mb-6">
              You are now an official member of this organization. Your commitment to making a difference has been recorded. Welcome aboard — together we create real change.
            </p>
            <button onClick={() => { setJoinStep(null); setSelectedOrg(null); }} className="w-full py-3 bg-emerald-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-emerald-900">
              Enter Portal
            </button>
          </div>
        </div>
      )}

      {/* DONATE BKASH MODAL */}
      {donateStep === 'form' && (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-pink-600 p-6 text-center">
              <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center mb-3 shadow-lg">
                <span className="text-2xl font-black text-pink-600">b</span>
              </div>
              <h2 className="text-white font-black text-lg">bKash Payment</h2>
              <p className="text-pink-100 text-xs mt-1">Donating to: {selectedOrg?.title}</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">bKash Number</label>
                <input type="tel" value={donateForm.number} onChange={e => setDonateForm({ ...donateForm, number: e.target.value })} placeholder="01XXXXXXXXX" className="w-full px-3 py-2.5 border border-gray-200 text-xs rounded-xl focus:outline-none focus:border-pink-400" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Amount (BDT)</label>
                <input type="number" value={donateForm.amount} onChange={e => setDonateForm({ ...donateForm, amount: e.target.value })} placeholder="Enter amount" className="w-full px-3 py-2.5 border border-gray-200 text-xs rounded-xl focus:outline-none focus:border-pink-400" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">PIN Number</label>
                <input type="password" maxLength={5} value={donateForm.pin} onChange={e => setDonateForm({ ...donateForm, pin: e.target.value })} placeholder="5-digit PIN" className="w-full px-3 py-2.5 border border-gray-200 text-xs rounded-xl focus:outline-none focus:border-pink-400" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => { setDonateStep(null); setSelectedOrg(null); }} className="flex-1 py-2.5 text-xs font-bold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200">Cancel</button>
                <button
  onClick={() => {

    if (donateForm.number && donateForm.amount && donateForm.pin) {

      setDonations(prev => [
        ...prev,
        {
          donor: currentUser?.name,
          amount: Number(donateForm.amount)
        }
      ]);

      setDonateStep('thanks');

    } else {
      alert('Please fill in all fields.');
    }

  }} className="flex-1 py-2.5 text-xs font-black text-white bg-pink-600 rounded-xl hover:bg-pink-700">
                  Confirm Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DONATE THANKS MODAL */}
      {donateStep === 'thanks' && (
        <div className="fixed inset-0 z-[120] bg-pink-900/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-400 via-rose-500 to-red-400"></div>
            <span className="text-5xl block mb-4">💝</span>
            <h2 className="text-xl font-black text-gray-900 mb-2">Thank You, {currentUser?.name}!</h2>
            <p className="text-xs text-pink-700 font-semibold mb-4 bg-pink-50 py-2 px-4 rounded-xl inline-block">
              ৳{donateForm.amount} donated to {selectedOrg?.title}
            </p>
            <p className="text-xs text-gray-500 leading-relaxed mb-6">
              Your generous contribution will make a real difference in the lives of those we serve. Every taka counts, and your support keeps our mission alive. From the entire ChangeMakers family — thank you from the heart.
            </p>
            <button onClick={() => { setDonateStep(null); setSelectedOrg(null); }} className="w-full py-3 bg-pink-600 text-white font-black text-xs rounded-xl hover:bg-pink-700">
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* APPLY TIMER */}
      {isTimerActive && (
        <div className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full p-8 rounded-3xl border border-gray-100 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full border-4 border-dashed border-red-500 animate-spin mx-auto flex items-center justify-center text-xl font-black text-red-600 mb-4">
              {timerCount}s
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-2">Processing Your Application...</h3>
            <p className="text-xs text-gray-400 font-medium px-4 mb-6">
              Your application will be confirmed in {timerCount} seconds. You may decline below if you changed your mind.
            </p>
            <button onClick={() => { setIsTimerActive(false); alert('Application declined.'); }} className="px-6 py-2.5 bg-red-600 text-white font-black text-xs uppercase tracking-wide rounded-xl shadow hover:bg-red-700">
              Decline Application
            </button>
          </div>
        </div>
      )}

      {/* CELEBRATION */}
      {showCelebration && (
        <div className="fixed inset-0 z-[130] bg-emerald-900/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-emerald-100 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-teal-400 via-emerald-500 to-lime-400"></div>
            <span className="text-5xl block mb-4 animate-bounce">🎉</span>
            <h2 className="text-2xl font-black text-emerald-900 tracking-tight mb-2">Welcome, {celebrationName || currentUser?.name}!</h2>
            <p className="text-xs text-emerald-700 font-semibold mb-6 bg-emerald-50 py-2.5 px-4 rounded-xl inline-block">
              ✨ Registration Confirmed: You are authorized to participate!
            </p>
            <p className="text-xs text-gray-400 font-medium px-2 leading-relaxed mb-6">
              Your profile has been added to this event's active participant list. Report directly to the location on the scheduled date and time. We look forward to seeing you make a difference!
            </p>
            <button onClick={() => setShowCelebration(false)} className="w-full py-3 bg-emerald-800 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md hover:bg-emerald-900">
              Enter Portal
            </button>
          </div>
        </div>
      )}

      {/* EVENT CREATE/EDIT FORM */}
      {isEventFormOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleSaveEvent} className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col my-auto">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h2 className="text-sm font-black text-gray-900 uppercase tracking-wider">
                {editingEvent ? '✏️ Edit Event' : '✨ Create New Event'}
              </h2>
              <button type="button" onClick={() => setIsEventFormOpen(false)} className="text-gray-400 hover:text-black font-bold text-xs">✕</button>
            </div>
            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Event Title</label>
                <input type="text" required value={eventFormData.title} onChange={e => setEventFormData({ ...eventFormData, title: e.target.value })} placeholder="e.g. Tree Plantation Drive" className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Date</label>
                  <input type="date" required value={eventFormData.date} onChange={e => setEventFormData({ ...eventFormData, date: e.target.value })} className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Time</label>
                  <input type="text" required value={eventFormData.time} onChange={e => setEventFormData({ ...eventFormData, time: e.target.value })} placeholder="e.g. 09:30 AM" className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Location</label>
                <input type="text" required value={eventFormData.place} onChange={e => setEventFormData({ ...eventFormData, place: e.target.value })} placeholder="e.g. CRB Hills, Chittagong" className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Description</label>
                <textarea required rows="2" value={eventFormData.description} onChange={e => setEventFormData({ ...eventFormData, description: e.target.value })} placeholder="Describe the event objective..." className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">📋 Requirements</label>
                <input type="text" value={eventFormData.requirements} onChange={e => setEventFormData({ ...eventFormData, requirements: e.target.value })} placeholder="e.g. Bring water bottle, comfortable shoes." className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">🎁 Facilities & Perks</label>
                <input type="text" value={eventFormData.facilities} onChange={e => setEventFormData({ ...eventFormData, facilities: e.target.value })} placeholder="e.g. Free saplings, lunch boxes, certificates." className="w-full px-3 py-2 border border-gray-200 text-xs rounded-xl focus:outline-none" />
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button type="submit" className="px-5 py-2.5 bg-emerald-800 text-white font-bold text-xs rounded-xl shadow hover:bg-emerald-900">
                {editingEvent ? 'Save Changes' : 'Publish Event'}
              </button>
            </div>
                    </form>
        </div>
      )}

      <footer
        className="mt-auto py-8"
        style={{ backgroundColor: "#9DD29C" }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-xl font-black text-gray-800">
            ChangeMakers
          </h3>

          <p className="text-sm text-gray-700 mt-2">
            Connecting Volunteers, Communities, and Organizations for Social Impact.
          </p>

          <div className="mt-4 text-sm text-gray-700">
            📧 support@changemakers.org | 📞 +880 1712-345678
          </div>

          <p className="mt-4 text-xs text-gray-600">
            © 2025 ChangeMakers NGO Management System
          </p>
        </div>
      </footer>

    </div>
  );
}