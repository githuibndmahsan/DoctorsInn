export const doctors = [
  {
    id: '1',
    name: 'Dr. Ayesha Khan',
    email: 'ayesha.khan@doctorsin.com',
    specialization: 'Cardiologist',
    qualification: 'FCPS (Cardiology)',
    experience: 12,
    fee: 2500,
    clinicName: 'Heart Care Clinic, Lahore',
    availability: 'Mon–Fri, 10AM–4PM',
    rating: 4.9,
    verified: true,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop',
  },
  {
    id: '2',
    name: 'Dr. Bilal Ahmed',
    email: 'bilal.ahmed@doctorsin.com',
    specialization: 'General Physician',
    qualification: 'MBBS, MCPS',
    experience: 8,
    fee: 1200,
    clinicName: 'Medico Clinic, Karachi',
    availability: 'Daily, 9AM–6PM',
    rating: 4.7,
    verified: true,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
  },
  {
    id: '3',
    name: 'Dr. Sana Mir',
    email: 'sana.mir@doctorsin.com',
    specialization: 'Dermatologist',
    qualification: 'FCPS (Dermatology)',
    experience: 7,
    fee: 2000,
    clinicName: 'SkinCare Centre, Islamabad',
    availability: 'Mon–Sat, 11AM–5PM',
    rating: 4.8,
    verified: true,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop',
  },
  {
    id: '4',
    name: 'Dr. Usman Raza',
    email: 'usman.raza@doctorsin.com',
    specialization: 'Orthopedic Surgeon',
    qualification: 'FCPS (Ortho)',
    experience: 15,
    fee: 3000,
    clinicName: 'Bone & Joint Hospital, Lahore',
    availability: 'Tue & Thu, 2PM–7PM',
    rating: 4.6,
    verified: true,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop',
  },
  {
    id: '5',
    name: 'Dr. Mahnoor Siddiqi',
    email: 'mahnoor.siddiqi@doctorsin.com',
    specialization: 'Gynecologist',
    qualification: 'FCPS (Obs & Gynae)',
    experience: 10,
    fee: 2200,
    clinicName: "Women's Health Clinic, Karachi",
    availability: 'Mon–Wed–Fri, 12PM–5PM',
    rating: 4.9,
    verified: true,
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop',
  },
  {
    id: '6',
    name: 'Dr. Kamran Baig',
    email: 'kamran.baig@doctorsin.com',
    specialization: 'Neurologist',
    qualification: 'FCPS (Neurology)',
    experience: 11,
    fee: 3500,
    clinicName: 'NeuroLife Clinic, Rawalpindi',
    availability: 'Mon–Fri, 3PM–8PM',
    rating: 4.7,
    verified: false,
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop',
  },
  {
    id: '7',
    name: 'Dr. Hira Noor',
    email: 'hira.noor@doctorsin.com',
    specialization: 'Child Specialist',
    qualification: 'FCPS (Paediatrics)',
    experience: 6,
    fee: 1500,
    clinicName: 'Little Stars Clinic, Lahore',
    availability: 'Daily, 10AM–2PM',
    rating: 4.8,
    verified: true,
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&h=200&fit=crop',
  },
  {
    id: '8',
    name: 'Dr. Farhan Qureshi',
    email: 'farhan.qureshi@doctorsin.com',
    specialization: 'Psychiatrist',
    qualification: 'FCPS (Psychiatry)',
    experience: 9,
    fee: 2800,
    clinicName: 'Mind Wellness Centre, Islamabad',
    availability: 'Tue–Thu–Sat, 11AM–6PM',
    rating: 4.5,
    verified: true,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop',
  },
]

export function searchDoctors(query = '', location = '') {
  const q = query.toLowerCase()
  const l = location.toLowerCase()
  return doctors.filter(d => {
    const matchQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.specialization.toLowerCase().includes(q) ||
      d.qualification.toLowerCase().includes(q) ||
      d.clinicName.toLowerCase().includes(q)
    const matchLocation = !l || d.clinicName.toLowerCase().includes(l)
    return matchQuery && matchLocation
  })
}

export function getDoctorById(id) {
  return doctors.find(d => d.id === id) || null
}
