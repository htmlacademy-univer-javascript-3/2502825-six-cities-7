import {memo, useState} from 'react';
import {SortType} from '../../const';

type SortOptionsProps = {
  activeSort: SortType;
  onSortChange: (sort: SortType) => void;
};

function SortOptions({activeSort, onSortChange}: SortOptionsProps): JSX.Element {
  const [isOpened, setIsOpened] = useState(false);

  const handleSortTypeClick = () => {
    setIsOpened((isCurrentlyOpened) => !isCurrentlyOpened);
  };

  const handleOptionClick = (sort: SortType) => {
    onSortChange(sort);
    setIsOpened(false);
  };

  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>{' '}
      <span className="places__sorting-type" tabIndex={0} onClick={handleSortTypeClick}>
        {activeSort}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className={`places__options places__options--custom${isOpened ? ' places__options--opened' : ''}`}>
        {Object.values(SortType).map((sort) => (
          <li
            key={sort}
            className={`places__option${sort === activeSort ? ' places__option--active' : ''}`}
            tabIndex={0}
            onClick={() => handleOptionClick(sort)}
          >
            {sort}
          </li>
        ))}
      </ul>
    </form>
  );
}

const MemoizedSortOptions = memo(SortOptions);

export default MemoizedSortOptions;
