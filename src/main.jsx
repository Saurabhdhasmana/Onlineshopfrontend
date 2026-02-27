import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Sidebar } from './Components/Comman/Sidebar.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { MainLayout } from './Components/Comman/MainLayout.jsx'
import { Home } from './Components/Pages/Home.jsx'

import { Login } from './Components/Pages/LoginPage.jsx'

// import { Newsletter } from './Components/Pages/Newsletter.jsx'
import { SubSubCategory } from './Components/Pages/SubSubCategory/AddSubSubcategory.jsx'
import { AddColorForm } from './Components/Pages/Color/AddColorForm.jsx'
import { ViewColor } from './Components/Pages/Color/ViewColor.jsx'
import { ViewSubCategory } from './Components/Pages/SubCategory/ViewSubCategory.jsx'
import { ViewSubSubCategory } from './Components/Pages/SubSubCategory/ViewSubSubCategory.jsx'
import { ViewTestimonial } from './Components/Pages/Testimonial/ViewTestimonials.jsx'
import { AddMaterial } from './Components/Pages/Material/AddMaterial.jsx'
import { ViewMaterial } from './Components/Pages/Material/ViewMaterial.jsx'
import { ViewCategory } from './Components/Pages/Category/ViewCategory.jsx'
import { AddCategory } from './Components/Pages/Category/AddCategory.jsx'
import { ViewUser } from './Components/Pages/User/ViewUser.jsx'
import { AddProduct } from './Components/Pages/Product/AddProduct.jsx'
import { ViewProduct } from './Components/Pages/Product/ViewProduct.jsx'
import { ContactEnquiry } from './Components/Pages/Contact/ContactEnquiry.jsx'
import { Newsletter } from './Components/Pages/Newsletter/Newsletter.jsx'
import { SubCategory } from './Components/Pages/SubCategory/AddSubCategory.jsx'
import { AddWhyChooseus } from './Components/Pages/WhyChooseus/AddWhychooseus.jsx'
import { AddTestimonial } from './Components/Pages/Testimonial/AddTestimonial.jsx'
import { Viewwhychoose } from './Components/Pages/WhyChooseus/ViewWhyChooseus.jsx'
import OrdersList from './Components/Pages/Order.jsx'
import { MainContext } from './Components/Context/MainContext.jsx'
import { UserProfile } from './Components/Pages/UserProfile.jsx'
import { CompanyProfile } from './Components/Pages/CompanyProfile.jsx'
import { AddSlider } from './Components/Pages/Slider/AddSlider.jsx'
import { ViewSlider } from './Components/Pages/Slider/ViewSlider.jsx'
import { AddfaqForm } from './Components/Pages/Faq/AddfaqForm.jsx'
import { Viewfaq } from './Components/Pages/Faq/Viewfaq.jsx'
import { AddCountryForm } from './Components/Pages/Country/AddCountryForm.jsx'
import { ViewCountry } from './Components/Pages/Country/ViewCountry.jsx'


createRoot(document.getElementById('root')).render(
  <>
    <MainContext>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path={'/dashboard'} element={<Home />} />
            <Route path={'/view/user'} element={<ViewUser />} />

            <Route path='enquiry'>
              <Route path={'contact'} element={<ContactEnquiry />} />
              <Route path={'newsletter'} element={<Newsletter />} />
            </Route>

            <Route path='subsubcategory'>
              <Route path={'add'} element={<SubSubCategory />} />
              <Route path={'edit/:id?'} element={<SubSubCategory />} />
              <Route path={'view'} element={<ViewSubSubCategory />} />
            </Route>

            <Route path={'category'}>
              <Route path={'add'} element={<AddCategory />} />
              <Route path={'edit/:id?'} element={<AddCategory />} />
              <Route path={'view'} element={<ViewCategory />} />
            </Route>

            <Route path='subcategory'>
              <Route path={'add'} element={<SubCategory />} />
              <Route path={'edit/:id?'} element={<SubCategory />} />
              <Route path={'view'} element={<ViewSubCategory />} />
            </Route>

            <Route path='color'>
              <Route path={'add'} element={<AddColorForm />} />
              <Route path={'edit/:id'} element={<AddColorForm />} />
              <Route path={'view'} element={<ViewColor />} />
            </Route>

            <Route path='material'>
              <Route path={'add'} element={<AddMaterial />} />
              <Route path={'edit/:id?'} element={<AddMaterial />} />
              <Route path={'view'} element={<ViewMaterial />} />
            </Route>

            <Route path='product'>
              <Route path={'add'} element={<AddProduct />} />
              <Route path={'edit/:id?'} element={<AddProduct />} />
              <Route path={'view'} element={<ViewProduct />} />
            </Route>

            <Route path='Testimonial'>
              <Route path='add' element={<AddTestimonial />} />
              <Route path='edit/:id' element={<AddTestimonial />} />
              <Route path={'view'} element={<ViewTestimonial />} />
            </Route>

            <Route path='slider'>
              <Route path='add' element={<AddSlider />} />
              <Route path='edit/:id?' element={<AddSlider />} />
              <Route path='view' element={<ViewSlider />} />
            </Route>


            <Route path='faq'>
              <Route path={'add'} element={<AddfaqForm />} />
              <Route path={'edit/:id?'} element={<AddfaqForm />} />
              <Route path={'view'} element={<Viewfaq />} />
            </Route>

            <Route path='country'>
              <Route path={'add'} element={<AddCountryForm />} />
              <Route path={'edit/:id?'} element={<AddCountryForm />} />
              <Route path={'view'} element={<ViewCountry />} />
            </Route>


            <Route path='/addwhychoose' element={<AddWhyChooseus />} />
            <Route path='/viewwhychoose' element={<Viewwhychoose />} />


            <Route path='/orderlist' element={<OrdersList />} />
            <Route path={'/profile'} element={<UserProfile />} />
            <Route path={'/companyProfile'} element={<CompanyProfile />} />
          </Route>

          <Route path={'/'} element={<Login />} />

        </Routes>

      </BrowserRouter>
    </MainContext>


  </>,
)
