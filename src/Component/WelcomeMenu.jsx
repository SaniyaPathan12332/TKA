import React from 'react'

function WelcomeMenu() {
  return (
    <div>
        <nav class="bg-gray-800 p-4">
        <div class="container mx-auto flex justify-between items-center">
            
            <div class="text-white text-2xl font-bold">
                <a href="/">Employee</a>
            </div>

            
            <div class="space-x-4">
                <a href="/login" class="text-white bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-md tracking-duration-300">Login</a>
                <a href="/register" class="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition duration-300">Register</a>
            </div>
        </div>
    </nav>
    </div>
  )
}

export default WelcomeMenu
