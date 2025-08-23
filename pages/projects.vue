<template>
	<div class="w-full h-full  flex">
		<SidebarBase class="hidden lg:flex">
			<div class="flex flex-col ">
				<div class="flex justify-start items-center gap-3 py-3 text-white pl-4">
					<i class="ri-arrow-down-s-fill"></i>
					<h2>projects</h2>
				</div>
				<LineH></LineH>
				<CustomProjectsTechnoList />
			</div>
		</SidebarBase>
		<div class="w-full ">
			<div class="flex flex-col h-full">
				<div class="hidden lg:flex justify-start items-center gap-5 pl-2 ">
					<h2 class="py-3">all</h2>
					<i class="ri-close-line"></i>
					<LineV></LineV>
				</div>
				<LineH class="hidden lg:flex "></LineH>
				<div class="p-5  flex lg:hidden">
					<p>_projects</p>
				</div>
				<CustomAccordion title="projects" class="flex lg:hidden">
					<CustomProjectsTechnoList />
				</CustomAccordion>
				<div class="w-full h-full p-5 lg:p-8">
					<div class="w-full h-full  grid grid-cols-1  lg:grid-cols-3 gap-10">
						<div class="flex flex-col " v-for="project in projectsStore.projects">
							<div class="flex gap-4">
								<span class="text-orange">{{ project.title }}</span>
								<span>//{{ project.category }}</span>
							</div>
							<div class="rounded-md border border-line mt-3">
								<div class="h-40 w-full bg-primary-dark rounded-md">
								</div>
								<div class="p-5">
									<p class="text-gray-500 pb-4">{{ project.description }}</p>
									<a :href="project.link" target="_blank" class="px-5 py-2 bg-line text-sm rounded-md ">view-project</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

		</div>
	</div>
</template>


<script setup lang="ts">

import { useProjectsStore } from '~/stores/projects'

const projectsStore = useProjectsStore()
projectsStore.initProjects()


useSeoMeta({
	title: 'Projects & Achievements',
	description: 'Portfolio of 20+ web applications and 9 mobile apps. Engineering Manager at EdoMatch, Mandela Washington Fellow 2024. Expert in Python, FastAPI, Flutter, and scalable architectures.',
	keywords: 'EdoMatch, Makifaa, Ufami Group, Engineering Manager, Python, FastAPI, MongoDB, Flutter, Mobile Development, Backend Development, Vector Database, AI, Machine Learning, Mandela Washington Fellow, Software Engineer, Togo, Africa, Stripe Integration, Microservices, Redis, Celery, Meilisearch, Laravel, Firebase, Express.js, REST API, Agile, DevOps, Docker, Kubernetes, AWS',
})

</script>
