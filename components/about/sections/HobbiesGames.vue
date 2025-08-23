<template>
	<div class="w-full flex justify-start items-start p-6">
		<div class="flex flex-col gap-6 w-full">
			<!-- Header Section -->
			<div class="mb-4">
				<h2 class="text-2xl text-blue-dark font-bold mb-2">Games</h2>
				<p class="text-gray-400">Strategic thinking and problem-solving through gaming</p>
			</div>

			<!-- Gaming Preferences -->
			<div class="border border-line rounded-lg p-6">
				<h3 class="text-lg text-orange mb-4">🎮 Gaming Preferences</h3>
				<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-brain-line text-purple text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Strategy Games</h4>
							<p class="text-sm text-gray-400">Chess, Civilization VI, Age of Empires</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-puzzle-line text-green-light text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Puzzle Games</h4>
							<p class="text-sm text-gray-400">Portal series, The Witness, Baba Is You</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-code-s-slash-line text-orange text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Programming Games</h4>
							<p class="text-sm text-gray-400">Human Resource Machine, TIS-100, Screeps</p>
						</div>
					</div>
					<div class="flex items-start gap-3 p-3 bg-line/10 rounded-lg hover:bg-line/20 transition-colors">
						<i class="ri-building-2-line text-blue-dark text-xl"></i>
						<div>
							<h4 class="text-white font-medium">Building & Simulation</h4>
							<p class="text-sm text-gray-400">SimCity, Cities: Skylines, Minecraft</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Gaming Platforms -->
			<div class="border-t border-line pt-6">
				<h3 class="text-lg text-purple mb-4">Platforms</h3>
				<div class="flex flex-wrap gap-3">
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						PC Gaming
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Steam
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Mobile Strategy
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Browser Games
					</span>
					<span class="px-3 py-1 bg-line/30 border border-line rounded-full text-sm hover:border-blue-dark transition-colors">
						Chess.com
					</span>
				</div>
			</div>

			<!-- Gaming Stats -->
			<div class="border border-line rounded-lg p-4 bg-gradient-to-br from-blue-dark/5 to-purple/5">
				<h4 class="text-md text-white mb-3">🏆 Gaming Philosophy</h4>
				<p class="text-sm text-gray-400">
					Games that challenge the mind, improve problem-solving skills, and offer strategic depth. 
					Perfect for unwinding after coding sessions while keeping the brain engaged.
				</p>
			</div>
		</div>
	</div>
</template>

<script setup>
</script>