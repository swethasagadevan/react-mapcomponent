import React from 'react'
import imageone from '../assets/images/dog1.jpg'
import imagetwo from '../assets/images/dog2.jpg'
import imagethree from '../assets/images/dog3.jpg'
import imagefour from '../assets/images/dog4.jpg'
import imagefive from '../assets/images/dog5.jpg'
import imagesix from '../assets/images/dog6.jpg'
import imageseven from '../assets/images/dog7.jpg'
import imageeight from '../assets/images/dog8.jpg'

const imageGallery =[
    {
    image:imageone,
    title:"Julie's Rabbit Ears"
    },
    {
    image:imagetwo,
    title:"The Saint Doggo"
    },
    {
    image:imagethree,
    title:"The Innocent Look"
    },
    {
    image:imagefour,
    title:"Friendly one"
    },
    {
    image:imagefive,
    title:"Rabbit Ears"
    },
    {
    image:imagesix,
    title:"Big Eyed Buggy"
    },
    {
    image:imageseven,
    title:"Julie's Ears"
    },
    {
    image:imageeight,
    title:"Cute doggo"
    },

]

const Gallery = () => {
  return (
    <section >
        <div className='div_imageGallery'>
        {
            imageGallery.map((arrayImage ,index)=>(
                <div class="pictureframe">
                <img key={index} src={arrayImage.image} alt="dog image" />
                <p>{arrayImage.title}</p>
                </div>
            ))
        }
        </div>
    </section>
  )
}

export default Gallery;