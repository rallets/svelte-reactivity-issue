type Group = { id: number; name: string; };
type Point = { id: number; groupId: number; name: string; };

class State {
	selectedGroupId = $state<number | undefined>(undefined);
	selectedPointId = $state<number | undefined>(undefined);

	groups = $state.raw<Group[]>([]);
	points = $state.raw<Point[]>([]);

	derivedState = $state<string | undefined>(undefined);

	_selectedGroup = $derived.by(() => {
		if (!this.points) {
			return undefined;
		}
		if (!this.selectedGroupId) {
			return undefined;
		}
		const group = this.groups.find(x => x.id === this.selectedGroupId);
		return group;
	});

	selectedPoint = $derived.by(() => {
		if (!this.points) {
			return undefined;
		}
		if (!this._selectedGroup) {
			return undefined;
		}
		if (!this.selectedPointId) {
			return undefined;
		}
		const point = (this.points ?? []).find(x => x.id === this.selectedPointId);
		return point;
	});

	init() {
		this.groups = [
			{ id: 1, name: "Group1" },
			{ id: 2, name: "Group2" },
		];

		this.points = [
			{ id: 1, groupId: 1, name: "Group1 - Point1" },
			{ id: 2, groupId: 2, name: "Group2 - Point2" },
		];
	}

	unselectPoint() {
		this.selectedGroupId = undefined;
		this.selectedPointId = undefined;

		this.derivedState = undefined;
	}

	selectPoint(groupId: number, pointId: number) {
		// from svelte 5.43.0 the local store need to be resetted to be able to get an updated derived.
		// this.selectedGroupId = undefined;
		// this.selectedPointId = undefined;

		this.selectedGroupId = groupId;
		this.selectedPointId = pointId;

		const point = this.selectedPoint;
		if (!point) {
			return;
		}

		this.derivedState = point.name;
	}
}

function create() {
	const store = new State();
	return store;
}

export const Store = create();
