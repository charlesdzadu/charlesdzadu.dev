<template>
	<div class="w-full h-full overflow-hidden">
		<div class="flex flex-col h-full">
			<div class="w-full flex-1 overflow-hidden flex flex-col lg:flex-row justify-start lg:justify-between">
				<div class="flex-1 overflow-y-auto no-scrollbar">
					<slot> </slot>
				</div>
				<div class="hidden lg:flex flex-shrink-0">
					<LineV></LineV>
					<div class="relative w-[20px] h-full m-1 bg-primary-dark">
						<div 
							class="absolute bottom-0 left-0 w-full bg-green-light transition-all duration-300 ease-out"
							:style="{ height: `${scrollProgress}%` }"
						></div>
					</div>
					<LineV></LineV>
				</div>
				<div class="w-full lg:w-1/2 overflow-y-auto no-scrollbar flex justify-start items-start p-6">
					<CodeSnippets></CodeSnippets>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
defineProps({
	title: {
		type: String,
		default: 'about',
	},
	scrollProgress: {
		type: Number,
		default: 0,
	},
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
