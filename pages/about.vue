<template>
	<div class="w-full h-full flex flex-col lg:flex-row overflow-hidden">
		<AboutSidebar class="hidden lg:flex" :activeSection="activeSection"></AboutSidebar>
		<AboutMobileSidebar class="flex lg:hidden" :activeSection="activeSection"></AboutMobileSidebar>
		<AboutBase title="about-me" :scrollProgress="scrollProgress">
			<div ref="scrollContainer" class="w-full h-full overflow-y-auto scroll-smooth no-scrollbar" @scroll="handleScroll">
				<!-- Why Me Section -->
				<section id="why-me" class="scroll-mt-4">
					<WhyMe />
				</section>
				
				<!-- Experiences Section -->
				<section id="experiences" class="scroll-mt-4">
					<Experiences />
				</section>
				
				<!-- Skills Frontend Section -->
				<section id="skills-frontend" class="scroll-mt-4">
					<SkillsFrontend />
				</section>
				
				<!-- Skills Backend Section -->
				<section id="skills-backend" class="scroll-mt-4">
					<SkillsBackend />
				</section>
				
				<!-- Skills Mobile Section -->
				<section id="skills-mobile" class="scroll-mt-4">
					<SkillsMobile />
				</section>
				
				<!-- Skills DevOps Section -->
				<section id="skills-devops" class="scroll-mt-4">
					<SkillsDevops />
				</section>
				
				<!-- Educations Section -->
				<section id="educations" class="scroll-mt-4">
					<Educations />
				</section>
				
				<!-- Certificates Section -->
				<section id="certificates" class="scroll-mt-4">
					<Certificates />
				</section>
				
				<!-- Languages Section -->
				<section id="languages" class="scroll-mt-4">
					<Languages />
				</section>
				
				<!-- Hobbies Music Section -->
				<section id="hobbies-music" class="scroll-mt-4">
					<HobbiesMusic />
				</section>
				
				<!-- Hobbies Movies Section -->
				<section id="hobbies-movies" class="scroll-mt-4">
					<HobbiesMovies />
				</section>
				
				<!-- Hobbies Books Section -->
				<section id="hobbies-books" class="scroll-mt-4">
					<HobbiesBooks />
				</section>
				
				<!-- Hobbies Games Section -->
				<section id="hobbies-games" class="scroll-mt-4">
					<HobbiesGames />
				</section>
			</div>
		</AboutBase>
	</div>
</template>

<script setup>
import { nextTick } from 'vue'
import WhyMe from '~/components/about/sections/WhyMe.vue'
import Experiences from '~/components/about/sections/Experiences.vue'
import SkillsFrontend from '~/components/about/sections/SkillsFrontend.vue'
import SkillsBackend from '~/components/about/sections/SkillsBackend.vue'
import SkillsMobile from '~/components/about/sections/SkillsMobile.vue'
import SkillsDevops from '~/components/about/sections/SkillsDevops.vue'
import Educations from '~/components/about/sections/Educations.vue'
import Certificates from '~/components/about/sections/Certificates.vue'
import Languages from '~/components/about/sections/Languages.vue'
import HobbiesMusic from '~/components/about/sections/HobbiesMusic.vue'
import HobbiesMovies from '~/components/about/sections/HobbiesMovies.vue'
import HobbiesBooks from '~/components/about/sections/HobbiesBooks.vue'
import HobbiesGames from '~/components/about/sections/HobbiesGames.vue'

useSeoMeta({
	title: 'About DZADU K. Charles - Engineering Manager',
	description: 'Engineering Manager with expertise in Python, FastAPI, Flutter. Bachelor\'s in Computer Science & Mathematics. Mandela Washington Fellow 2024.',
	keywords: 'DZADU K. Charles, Engineering Manager, Software Engineer, Python, FastAPI, MongoDB, Flutter, Bachelor Computer Science, OpenClassrooms, University of Lomé, ALX, Backend Developer, Mobile Developer, Togo, Africa, French, English',
})

const scrollContainer = ref(null)
const activeSection = ref('why-me')
const scrollProgress = ref(0)

const handleScroll = () => {
	if (!scrollContainer.value) return
	
	const element = scrollContainer.value
	const scrollTop = element.scrollTop
	const scrollHeight = element.scrollHeight
	const clientHeight = element.clientHeight
	
	// Calculate scroll percentage
	const maxScroll = scrollHeight - clientHeight
	if (maxScroll > 0) {
		const percentage = (scrollTop / maxScroll) * 100
		scrollProgress.value = Math.min(100, Math.max(0, percentage))
	}
}

onMounted(() => {
	// Use nextTick to ensure the DOM is fully rendered
	nextTick(() => {
		const sections = [
			'why-me', 'experiences', 'skills-frontend', 'skills-backend', 
			'skills-mobile', 'skills-devops', 'educations', 'certificates', 
			'languages', 'hobbies-music', 'hobbies-movies', 'hobbies-books', 'hobbies-games'
		]
		
		const observerOptions = {
			root: scrollContainer.value,
			rootMargin: '-20% 0px -70% 0px',
			threshold: 0
		}
		
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					activeSection.value = entry.target.id
				}
			})
		}, observerOptions)
		
		sections.forEach(section => {
			const element = document.getElementById(section)
			if (element) {
				observer.observe(element)
			}
		})
		
		onUnmounted(() => {
			sections.forEach(section => {
				const element = document.getElementById(section)
				if (element) {
					observer.unobserve(element)
				}
			})
			observer.disconnect()
		})
	})
})
</script>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.no-scrollbar::-webkit-scrollbar {
	display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.no-scrollbar {
	-ms-overflow-style: none;  /* IE and Edge */
	scrollbar-width: none;  /* Firefox */
}
</style>
