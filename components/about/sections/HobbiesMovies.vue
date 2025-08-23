<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-orange font-bold mb-2">Movies & Series</h2>
				<p class="text-gray-400">Visual storytelling that inspires innovation</p>
			</div>

			<!-- Favorite Genres -->
			<div class="border border-line rounded-lg p-6">
				<h3 class="text-lg text-green-light mb-4">🎬 Favorite Genres</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-robot-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Sci-Fi & Technology</h4>
							<p class="text-sm text-gray-400">Black Mirror, Ex Machina, The Matrix</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-file-text-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Tech Documentaries</h4>
							<p class="text-sm text-gray-400">The Social Dilemma, AlphaGo, Code Rush</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-spy-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Thrillers</h4>
							<p class="text-sm text-gray-400">Mr. Robot, Silicon Valley, Inception</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-earth-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Biographies</h4>
							<p class="text-sm text-gray-400">Steve Jobs, The Imitation Game, The Social Network</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Currently Watching -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-purple mb-4">Currently Watching</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-orange transition-colors">
						Tech Startups Documentaries
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-orange transition-colors">
						AI & Future Series
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-orange transition-colors">
						Innovation Stories
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>