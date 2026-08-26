import {
  MapPin,
  Navigation,
  CalendarCheck,
  ShieldCheck,
  Languages,
  Bell,
  Smartphone,
  Radar,
  BellRing,
  Map,
  Code2,
  Cloud,
  Database,
  Globe2,
  Package,
  type LucideIcon
} from "lucide-react"

interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

interface Screenshot {
  title: string
  description: string
  image: string
}

interface Technology {
  name: string
  description: string
  icon: LucideIcon
}

interface Step {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

interface Highlight {
  label: string
  description: string
  icon: LucideIcon
}

export const features: Feature[] = [
  {
    title: "Smart Parking Discovery",
    description: "Users can discover available parking locations through the application.",
    icon: MapPin
  },
  {
    title: "Interactive Map",
    description: "The application uses an interactive map experience to visualize parking locations.",
    icon: Map
  },
  {
    title: "GPS & Location Tracking",
    description: "The system uses device location capabilities to support navigation and location-based functionality.",
    icon: Navigation
  },
  {
    title: "Parking Reservation",
    description: "Users can interact with parking locations and use the reservation workflow.",
    icon: CalendarCheck
  },
  {
    title: "Firebase Authentication",
    description: "Secure user authentication and account management through Firebase.",
    icon: ShieldCheck
  },
  {
    title: "Bilingual Experience",
    description: "Support for English and Turkish languages throughout the interface.",
    icon: Languages
  },
  {
    title: "Local Notifications",
    description: "Use of local push notifications for important application events.",
    icon: Bell
  },
  {
    title: "Modern Mobile Interface",
    description: "Responsive and user-friendly React Native interface designed for mobile-first usage.",
    icon: Smartphone
  }
]

export const screenshots: Screenshot[] = [
  {
    title: "Login / Authentication",
    description: "Secure sign-in and registration",
    image: "/images/auth.png"
  },
  {
    title: "Home Screen",
    description: "Main dashboard and quick actions",
    image: "/images/home.png"
  },
  {
    title: "Parking Details",
    description: "Detailed information about a parking location",
    image: "/images/parking.png"
  },
  {
    title: "User Account",
    description: "User profile and settings",
    image: "/images/profile.png"
  }
]

export const technologies: Technology[] = [
  {
    name: "React Native",
    description: "Cross-platform mobile application development.",
    icon: Smartphone
  },
  {
    name: "Expo",
    description: "Development and build workflow.",
    icon: Package
  },
  {
    name: "Firebase",
    description: "Authentication and backend-related services.",
    icon: Cloud
  },
  {
    name: "Firebase Hosting",
    description: "Deployment and project infrastructure where applicable.",
    icon: Database
  },
  {
    name: "Leaflet.js",
    description: "Interactive map functionality.",
    icon: Map
  },
  {
    name: "OpenStreetMap / Overpass API",
    description: "Parking/location data and mapping-related functionality.",
    icon: Globe2
  },
  {
    name: "JavaScript / TypeScript",
    description: "Application development languages.",
    icon: Code2
  },
  {
    name: "GPS / Device Location",
    description: "Location-aware functionality.",
    icon: Navigation
  },
  {
    name: "Local Notifications",
    description: "Local notification functionality.",
    icon: BellRing
  }
]

export const steps: Step[] = [
  {
    number: "01",
    title: "Open the Application",
    description: "Launch the app and sign in securely.",
    icon: Smartphone
  },
  {
    number: "02",
    title: "Discover Parking",
    description: "Browse parking locations on the interactive map.",
    icon: MapPin
  },
  {
    number: "03",
    title: "Select a Parking Location",
    description: "View details and choose the most convenient option.",
    icon: Map
  },
  {
    number: "04",
    title: "Reserve / Manage Parking",
    description: "Complete the reservation workflow directly in the app.",
    icon: CalendarCheck
  },
  {
    number: "05",
    title: "Navigate to the Location",
    description: "Use device GPS to reach the selected parking spot.",
    icon: Navigation
  }
]

export const highlights: Highlight[] = [
  {
    label: "Mobile Application",
    description: "Built with React Native and Expo",
    icon: Smartphone
  },
  {
    label: "Android",
    description: "Targeted for Android devices",
    icon: Radar
  },
  {
    label: "Firebase Powered",
    description: "Authentication and cloud services",
    icon: Cloud
  },
  {
    label: "Bilingual",
    description: "English & Turkish support",
    icon: Languages
  },
  {
    label: "GPS Enabled",
    description: "Location-aware experience",
    icon: Navigation
  },
  {
    label: "Interactive Maps",
    description: "Real-time parking visualization",
    icon: Map
  }
]