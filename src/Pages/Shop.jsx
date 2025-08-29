import React from 'react'
import { Hero } from '../Components/Hero/Hero'
import { Populars } from '../Components/Populars/Populars'
import { Offers } from '../Components/Offers/Offers'
import { NewCollections } from '../Components/NewCollections/NewCollections'
import { NewsLetter } from '../Components/NewsLetter/NewsLetter'

export const Shop = () => {
  return (
    <div>
    <Hero/>
    <Populars/>
    <Offers/>
    <NewCollections/>
    <NewsLetter/>
        </div>
  )
}
