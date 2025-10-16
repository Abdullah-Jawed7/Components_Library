"use client"

import { useState } from "react"
import Navbar from "../components/navigation/Navbar"
import Sidebar from "../components/navigation/Sidebar"
import LoginForm from "../components/auth/LoginForm"
import RegisterForm from "../components/auth/RegisterForm"
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm"
import StatsCards from "../components/dashboard/StatsCards"
import DataTable from "../components/dashboard/DataTable"
import ChartContainer from "../components/dashboard/ChartContainer"
import SearchBar from "../components/common/SearchBar"
import Modal from "../components/common/Modal"
import PricingTable from "../components/content/PricingTable"
import TestimonialCards from "../components/content/TestimonialCards"
import FAQAccordion from "../components/content/FAQAccordion"
import ContactForm from "../components/content/ContactForm"
import Toast from "../components/common/Toast"

// New E-commerce Components
import ProductListing from "../components/ecommerce/ProductListing"
import ProductDetails from "../components/ecommerce/ProductDetails"
import ShoppingCart from "../components/ecommerce/ShoppingCart"
import PaymentForm from "../components/ecommerce/PaymentForm"

// New Blog Components
import ArticleListing from "../components/blog/ArticleListing"
import ArticleDetail from "../components/blog/ArticleDetail"
import AuthorProfile from "../components/blog/AuthorProfile"
import TagCloud from "../components/blog/TagCloud"

// New Interactive Components
import Carousel from "../components/interactive/Carousel"
import Accordion from "../components/interactive/Accordion"
import Tabs from "../components/interactive/Tabs"
import ProgressBar from "../components/interactive/ProgressBar"

// New Utility Components
import Alert from "../components/utility/Alert"
// import ConfirmDialog from "../components/utility/ConfirmDialog"
import Tooltip from "../components/utility/Tooltip"
import LoadingIndicator from "../components/utility/LoadingIndicator"
import Badge from "../components/utility/Badge"
import Avatar from "../components/utility/Avatar"

// New Form Components
import AdvancedForm from "../components/forms/AdvancedForm"
import FileUpload from "../components/forms/FileUpload"
import RichTextEditor from "../components/forms/RichTextEditor"
import DateTimePicker from "../components/forms/DateTimePicker"

export default function ComponentShowcase() {
  const [activeComponent, setActiveComponent] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)

  const components = {
    dashboard: "Dashboard",
    auth: "Authentication",
    ecommerce: "E-commerce",
    blog: "Blog/Content",
    forms: "Advanced Forms",
    interactive: "Interactive",
    utility: "Utility",
    content: "Content Sections",
    common: "Common Elements",
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} onNotificationClick={() => setShowToast(true)} />

      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeComponent}
          onItemClick={setActiveComponent}
        />

        <main className="flex-1 p-6 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">SaaS UI Component Library</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Comprehensive reusable components for your MERN Stack SaaS projects
              </p>
            </div>

            {/* Component Navigation */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2">
                {Object.entries(components).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveComponent(key)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeComponent === key
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dashboard Components */}
            {activeComponent === "dashboard" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Stats Cards</h2>
                  <StatsCards />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Search Bar</h2>
                  <SearchBar onSearch={(query) => console.log("Search:", query)} />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Data Table</h2>
                  <DataTable />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Chart Container</h2>
                  <ChartContainer />
                </section>
              </div>
            )}

            {/* Authentication Components */}
            {activeComponent === "auth" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Login Form</h2>
                  <LoginForm onSubmit={(data) => console.log("Login:", data)} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Register Form</h2>
                  <RegisterForm onSubmit={(data) => console.log("Register:", data)} />
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Forgot Password</h2>
                  <ForgotPasswordForm onSubmit={(data) => console.log("Reset:", data)} />
                </div>
              </div>
            )}

            {/* E-commerce Components */}
            {activeComponent === "ecommerce" && (
              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Product Listing</h2>
                  <ProductListing />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Product Details</h2>
                  <ProductDetails />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Shopping Cart</h2>
                  <ShoppingCart />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Payment Form</h2>
                  <div className="max-w-2xl">
                    <PaymentForm onSubmit={(data) => console.log("Payment:", data)} />
                  </div>
                </section>
              </div>
            )}

            {/* Blog Components */}
            {activeComponent === "blog" && (
              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Article Listing</h2>
                  <ArticleListing />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Article Detail</h2>
                  <ArticleDetail />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Author Profile & Tag Cloud
                  </h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <AuthorProfile />
                    <TagCloud onTagClick={(tag) => console.log("Selected tag:", tag)} />
                  </div>
                </section>
              </div>
            )}

            {activeComponent === "forms" && (
              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                    Advanced Form Validation
                  </h2>
                  <div className="max-w-2xl">
                    <AdvancedForm onSubmit={(data) => console.log("Form:", data)} />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">File Upload</h2>
                  <div className="max-w-2xl">
                    <FileUpload onUpload={(files) => console.log("Files:", files)} />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Rich Text Editor</h2>
                  <div className="max-w-4xl">
                    <RichTextEditor onChange={(content) => console.log("Content:", content)} />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Date Time Picker</h2>
                  <div className="max-w-md space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date Only
                      </label>
                      <DateTimePicker
                        format="date"
                        onChange={(date) => console.log("Date:", date)}
                        placeholder="Select a date"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Time Only
                      </label>
                      <DateTimePicker
                        format="time"
                        onChange={(time) => console.log("Time:", time)}
                        placeholder="Select a time"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date and Time
                      </label>
                      <DateTimePicker
                        format="datetime"
                        onChange={(datetime) => console.log("DateTime:", datetime)}
                        placeholder="Select date and time"
                      />
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeComponent === "interactive" && (
              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Carousel</h2>
                  <Carousel />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Accordion</h2>
                  <div className="max-w-3xl">
                    <Accordion />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Tabs</h2>
                  <div className="max-w-4xl">
                    <Tabs />
                  </div>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Progress Indicators</h2>
                  <div className="max-w-2xl">
                    <ProgressBar />
                  </div>
                </section>
              </div>
            )}

            {activeComponent === "utility" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Alert System</h2>
                  <Alert />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Tooltip</h2>
                  <Tooltip />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Loading Indicators</h2>
                  <LoadingIndicator />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Badge Component</h2>
                  <Badge />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Avatar Component</h2>
                  <Avatar />
                </section>
              </div>
            )}

            {/* Content Sections */}
            {activeComponent === "content" && (
              <div className="space-y-12">
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Pricing Table</h2>
                  <PricingTable />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Testimonials</h2>
                  <TestimonialCards />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">FAQ Section</h2>
                  <FAQAccordion />
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Contact Form</h2>
                  <div className="max-w-2xl">
                    <ContactForm onSubmit={(data) => console.log("Contact:", data)} />
                  </div>
                </section>
              </div>
            )}

            {/* Common Elements */}
            {activeComponent === "common" && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Modal Component</h2>
                  <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Open Modal
                  </button>
                </section>
                <section>
                  <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Toast Notification</h2>
                  <button
                    onClick={() => setShowToast(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Show Toast
                  </button>
                </section>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Sample Modal">
        <p className="text-gray-600 dark:text-gray-400">
          This is a reusable modal component that can be used throughout your application.
        </p>
      </Modal>

      {/* Toast */}
      <Toast
        show={showToast}
        onClose={() => setShowToast(false)}
        message="This is a success notification!"
        type="success"
      />

      {/* Confirm Dialog */}
      {/*
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={() => {
          console.log("Confirmed!")
          setShowConfirmDialog(false)
        }}
        title="Confirm Action"
        message="Are you sure you want to perform this action? This cannot be undone."
        confirmText="Yes, Delete"
        cancelText="Cancel"
        type="danger"
      /> */}
    </div>
  )
}
