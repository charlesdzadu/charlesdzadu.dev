<template>
	<SidebarBase>
		<div class="flex h-full">
			<LineV></LineV>
			<div class="flex flex-col w-full">
				<div class="flex justify-start items-center gap-3 py-3 text-white pl-4">
					<i class="ri-arrow-down-s-fill"></i>
					<h2>_explorer</h2>
				</div>
				<LineH></LineH>
				<div class="px-4 py-5 flex flex-col gap-2">
					<template v-for="folder in menuData">
						<!-- File items (no children) -->
						<a v-if="folder.isFile" 
							:href="folder.href" 
							@click="handleLinkClick"
							class="flex gap-2 group cursor-pointer"
							:class="{ 'text-white': isActive(folder.href) }">
							<i class="ri-markdown-fill transition-colors"
								:class="{ 'text-white': isActive(folder.href), 'group-hover:text-white': !isActive(folder.href) }"></i>
							<span class="transition-colors"
								:class="{ 'text-white': isActive(folder.href), 'group-hover:text-white': !isActive(folder.href) }">{{ folder.title }}</span>
						</a>
						
						<!-- Folder items (with children) -->
						<div v-else-if="folder.isFolder" class="flex flex-col gap-2">
							<button @click="toggleFolder(folder.title)" class="flex gap-2 group">
								<i class="ri-folder-3-fill" :class="folder.color"></i>
								<span class="group-hover:text-white transition-colors">{{ folder.title }}</span>
							</button>
							<div v-show="openFolders.includes(folder.title)"
								class="flex flex-col gap-2 pl-6">
								<template v-for="link in folder.links">
									<a :href="link.href" 
										@click="handleLinkClick"
										class="flex gap-2 group cursor-pointer"
										:class="{ 'text-white': isActive(link.href) }">
										<i class="ri-markdown-fill transition-colors"
											:class="{ 'text-white': isActive(link.href), 'group-hover:text-white': !isActive(link.href) }"></i>
										<span class="transition-colors"
											:class="{ 'text-white': isActive(link.href), 'group-hover:text-white': !isActive(link.href) }">{{ link.title }}</span>
									</a>
								</template>
							</div>
						</div>
					</template>
				</div>
				<LineH></LineH>
				<div class="flex justify-start items-center gap-3 py-3 text-white pl-4">
					<i class="ri-arrow-down-s-fill"></i>
					<h2>contacts</h2>
				</div>
				<LineH></LineH>
				<div class="px-4 py-5 flex flex-col gap-2">
					<a class="flex gap-2 hover:text-white transition-colors" href="mailto:charles@dzadu.dev">
						<i class="ri-mail-fill"></i>
						<span>charles@dzadu.dev</span>
					</a>
					<a class="flex gap-2 hover:text-white transition-colors" href="tel:+22892569918">
						<i class="ri-phone-fill"></i>
						<span>(228) 92 56 99 18</span>
					</a>
				</div>
			</div>
		</div>
	</SidebarBase>
</template>

<script setup>
import aboutMenu from '~/data/about_menu'

const props = defineProps({
	activeSection: {
		type: String,
		default: 'why-me'
	}
})

const menuData = computed(() => {
	return aboutMenu[0]?.folders || []
})

const openFolders = ref(['_skills', '_hobbies'])

const toggleFolder = (folderTitle) => {
	const index = openFolders.value.indexOf(folderTitle)
	if (index > -1) {
		openFolders.value.splice(index, 1)
	} else {
		openFolders.value.push(folderTitle)
	}
}

const isActive = (href) => {
	const sectionId = href.replace('#', '')
	return props.activeSection === sectionId
}

const handleLinkClick = (e) => {
	e.preventDefault()
	const href = e.currentTarget.getAttribute('href')
	const elementId = href.replace('#', '')
	const element = document.getElementById(elementId)
	if (element) {
		element.scrollIntoView({ behavior: 'smooth' })
	}
}
</script>
