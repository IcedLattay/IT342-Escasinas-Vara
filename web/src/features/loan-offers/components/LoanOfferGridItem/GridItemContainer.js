import GridItemView from "./GridItemView";

export default function GridItemContainer({
    key,
    isLoading
}) {
    return (
        <GridItemView
            isLoading={isLoading}
        />
    );
}