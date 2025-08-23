<template>
	<div class="w-full h-full flex flex-col lg:flex-row overflow-hidden">
		<AboutSidebar class="hidden lg:flex"></AboutSidebar>
		<AboutMobileSidebar class="flex lg:hidden"></AboutMobileSidebar>
		<NuxtPage />
	</div>
</template>
<script setup>
useSeoMeta({
	title: 'About DZADU K. Charles - Engineering Manager',
	description: 'Engineering Manager with expertise in Python, FastAPI, Flutter. Bachelor\'s in Computer Science & Mathematics. Mandela Washington Fellow 2024.',
	keywords: 'DZADU K. Charles, Engineering Manager, Software Engineer, Python, FastAPI, MongoDB, Flutter, Bachelor Computer Science, OpenClassrooms, University of Lomé, ALX, Backend Developer, Mobile Developer, Togo, Africa, French, English',
})
</script>


