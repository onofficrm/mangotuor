import { BoardHeader } from '../components/board/BoardShared';
import { FreeBoardList, FreeBoardDetail } from '../components/board/FreeBoard';
import { GalleryBoardList, GalleryBoardDetail } from '../components/board/GalleryBoard';
import { NewsBoardList, NewsBoardDetail } from '../components/board/NewsBoard';
import { PoolVillaBoardList, PoolVillaBoardDetail } from '../components/board/PoolVillaBoard';

interface BoardPageProps {
  bo_table: string;
  wr_id: string | null;
}

export default function BoardPage({ bo_table, wr_id }: BoardPageProps) {
  let title = '';
  let description = '';
  let bgImage = '';
  let ContentComponent = null;

  switch (bo_table) {
    case 'free':
      title = '세부 여행톡';
      description = '세부 여행 질문, 일정, 후기와 현지 정보를 자유롭게 공유하세요.';
      bgImage = 'https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2940&auto=format&fit=crop';
      ContentComponent = wr_id ? <FreeBoardDetail wr_id={wr_id} /> : <FreeBoardList />;
      break;
    case 'gallery':
      title = '세부 여행갤러리';
      description = '세부에서 만난 아름다운 순간을 사진으로 공유하세요.';
      bgImage = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=2940&auto=format&fit=crop';
      ContentComponent = wr_id ? <GalleryBoardDetail wr_id={wr_id} /> : <GalleryBoardList />;
      break;
    case 'news':
      title = '세부 새소식';
      description = '세부 여행과 현지 생활에 필요한 새로운 소식을 확인하세요.';
      bgImage = 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2948&auto=format&fit=crop';
      ContentComponent = wr_id ? <NewsBoardDetail wr_id={wr_id} /> : <NewsBoardList />;
      break;
    case 'poolvila':
      title = '세부 풀빌라';
      description = '가족, 단체, 골프여행에 어울리는 세부 풀빌라를 찾아보세요.';
      bgImage = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop';
      ContentComponent = wr_id ? <PoolVillaBoardDetail wr_id={wr_id} /> : <PoolVillaBoardList />;
      break;
    default:
      title = '망고투어 게시판';
      description = '망고투어의 다양한 소식과 정보를 확인하세요.';
      ContentComponent = <div className="py-20 text-center text-slate-500">게시판을 찾을 수 없습니다.</div>;
  }

  // Do not show common header for PoolVilla Detail
  const showHeader = !(bo_table === 'poolvila' && wr_id);

  return (
    <>
      {showHeader && <BoardHeader title={title} description={description} bgImage={bgImage} />}
      {ContentComponent}
    </>
  );
}
