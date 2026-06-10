import { supabase } from '../supabase'

// Data Project Shodwe
const shodweProject = {
  Title: "Shodwe - Tumbler Premium Store",
  Description: "E-commerce website untuk tumbler premium dengan fitur personalisasi nama custom. Website menawarkan pengalaman belanja yang elegant dengan rating 4.9/5 dari 10k+ pelanggan puas. Didesain dengan fokus pada UX/UI modern dan sistem checkout yang user-friendly untuk kehidupan sehari-hari yang lebih stylish.",
  TechStack: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
  Features: [
    "Custom Name Engraving",
    "Product Catalog Management",
    "Shopping Cart System",
    "Customer Reviews & Ratings",
    "Secure Checkout Process",
    "Order Tracking",
    "Responsive Mobile Design",
    "Product Search & Filter"
  ],
  Link: "https://shodwe.free.nf",
  Github: "",
  Img: "https://raw.githubusercontent.com/yourusername/assets/main/shodwe-preview.png", // Update dengan URL gambar Anda
}

// Function untuk menambahkan project
export async function addShodweProject() {
  try {
    console.log('Adding Shodwe project...')
    
    const { data, error } = await supabase
      .from('projects')
      .insert([shodweProject])
      .select()

    if (error) {
      console.error('Error adding project:', error)
      return { success: false, error }
    }

    console.log('✅ Shodwe project added successfully!', data)
    return { success: true, data }
    
  } catch (err) {
    console.error('Exception:', err)
    return { success: false, error: err }
  }
}

// Untuk testing di console browser
window.addShodweProject = addShodweProject
