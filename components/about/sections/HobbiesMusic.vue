<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-purple font-bold mb-2">Music</h2>
				<p class="text-gray-400">Rhythms that fuel creativity and productivity</p>
			</div>

			<!-- Work Playlists -->
			<div class="border border-line rounded-lg p-6">
				<h3 class="text-lg text-orange mb-4">🎵 Work Playlists</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-headphone-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Deep Focus</h4>
							<p class="text-sm text-gray-400">Lo-fi beats, ambient sounds for deep coding sessions</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-rhythm-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Debugging Mode</h4>
							<p class="text-sm text-gray-400">Instrumental rock, electronic music for problem-solving</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-disc-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Creative Flow</h4>
							<p class="text-sm text-gray-400">Jazz fusion, world music for design and architecture</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-music-2-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Late Night Coding</h4>
							<p class="text-sm text-gray-400">Synthwave, retrowave for those midnight sessions</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Favorite Genres -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-purple mb-4">Favorite Genres</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Lo-fi Hip Hop
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Jazz
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Electronic
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Classical
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Afrobeat
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Synthwave
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						Ambient
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-purple transition-colors">
						World Music
					</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>