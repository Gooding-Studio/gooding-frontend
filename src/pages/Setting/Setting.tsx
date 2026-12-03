import { ChevronRightIcon } from "@/_shared/icons/line";
import { levelOf } from "@/_shared/level";
import { CATEGORIES } from "@/api/const";
import { updateMember } from "@/api/login";
import { interestAtom, userAtom } from "@/atoms/user";
import { Chip, ChipWrap } from "@/components/Chip/Chip";
import Switch from "@/components/Switch";
import {
  GhostButton,
  PageBody,
  PageTitle,
  PrimaryButton,
  TextField,
} from "@/components/ui";
import { useFetchRecord } from "@/hooks/api/useFetchRecord";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { useRouter } from "@/hooks/useRouter";
import { IInterest, IUser } from "@/types/user";
import {
  getAccessTokenFromLocalStorage,
  removeAccessTokenFromLocalStorage,
} from "@/utils/accessTokenHandler";
import { useState } from "react";
import { useRecoilState } from "recoil";
import {
  Actions,
  Avatar,
  Badge,
  EditBody,
  Field,
  FieldHead,
  Frame,
  Group,
  GroupLabel,
  Level,
  Panel,
  ProfileRow,
  Row,
  RowButton,
  RowText,
  SavedNote,
  Version,
} from "./Setting.styled";

const MAX_NAME = 15;
const MIN_INTERESTS = 3;

const categories = CATEGORIES.filter(
  (category) => category.interestCode !== "10"
);

const Setting = () => {
  const { routeTo } = useRouter();
  const [userProfile, setUserProfile] = useRecoilState<IUser | null>(userAtom);
  const [interests, setInterests] = useRecoilState<IInterest[]>(interestAtom);
  const { data: myRecords } = useFetchRecord();

  const [name, setName] = useState(userProfile?.name ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  /** 푸시 알림은 서버 설정 API 가 없어 브라우저에만 저장한다. */
  const [pushOn, setPushOn] = useLocalStorageState(
    "gooding.settings.push",
    false
  );

  const level = levelOf(myRecords?.length ?? 0);
  const nameTooLong = name.length > MAX_NAME;
  const enoughInterests = interests.length >= MIN_INTERESTS;
  const changed =
    name !== (userProfile?.name ?? "") ||
    interests.length !== (userProfile?.interests?.length ?? 0);
  const canSave =
    !!name.trim() && !nameTooLong && enoughInterests && changed && !saving;

  const toggleInterest = (category: IInterest) => {
    setSaved(false);
    setInterests((previous) =>
      previous.some((item) => item.interestCode === category.interestCode)
        ? previous.filter((item) => item.interestCode !== category.interestCode)
        : [...previous, category]
    );
  };

  const save = async () => {
    if (!canSave || !userProfile) return;
    setSaving(true);
    const next = { ...userProfile, name: name.trim(), interests };
    await updateMember(getAccessTokenFromLocalStorage(), next);
    setUserProfile(next);
    setSaving(false);
    setSaved(true);
  };

  const logout = () => {
    removeAccessTokenFromLocalStorage();
    routeTo("/login");
  };

  return (
    <PageBody>
      <PageTitle>설정</PageTitle>

      <Frame>
        <Group>
          <GroupLabel>프로필</GroupLabel>
          <Panel>
            <ProfileRow>
              <Avatar
                style={
                  userProfile?.imageUrl
                    ? { backgroundImage: `url(${userProfile.imageUrl})` }
                    : undefined
                }
              >
                {!userProfile?.imageUrl &&
                  (userProfile?.name?.slice(0, 1) || "굳")}
              </Avatar>
              <RowText>
                <strong style={{ fontSize: 16 }}>
                  {userProfile?.name || "굳잉러"}
                </strong>
                <Level>{level.label}</Level>
              </RowText>
            </ProfileRow>

            <EditBody>
              <Field>
                <FieldHead>
                  <strong>닉네임</strong>
                  <span>
                    {name.length} / {MAX_NAME}
                  </span>
                </FieldHead>
                <TextField
                  value={name}
                  placeholder="닉네임 입력"
                  aria-invalid={nameTooLong}
                  style={{ maxWidth: 320, height: 44 }}
                  onChange={(event) => {
                    setName(event.target.value);
                    setSaved(false);
                  }}
                />
              </Field>

              <Field>
                <FieldHead>
                  <strong>관심 카테고리</strong>
                  <span>
                    {interests.length}개 선택 · 최소 {MIN_INTERESTS}개
                  </span>
                </FieldHead>
                <ChipWrap>
                  {categories.map((category) => {
                    const selected = interests.some(
                      (item) => item.interestCode === category.interestCode
                    );
                    return (
                      <Chip
                        key={category.interestCode}
                        type="button"
                        $active={selected}
                        aria-pressed={selected}
                        onClick={() =>
                          toggleInterest({
                            interestCode: category.interestCode,
                            interestName: category.interestName,
                          })
                        }
                      >
                        {category.interestName}
                      </Chip>
                    );
                  })}
                </ChipWrap>
              </Field>

              <Actions>
                <PrimaryButton type="button" onClick={save} disabled={!canSave}>
                  {saving ? "저장 중…" : "변경사항 저장"}
                </PrimaryButton>
                {saved && <SavedNote>저장됐어요</SavedNote>}
                {nameTooLong && (
                  <SavedNote style={{ color: "#FF5A6E" }}>
                    닉네임은 {MAX_NAME}자 이내로 입력해주세요.
                  </SavedNote>
                )}
                {!enoughInterests && (
                  <SavedNote style={{ color: "#FF5A6E" }}>
                    카테고리를 {MIN_INTERESTS - interests.length}개 더
                    골라주세요.
                  </SavedNote>
                )}
              </Actions>
            </EditBody>
          </Panel>
        </Group>

        <Group>
          <GroupLabel>알림</GroupLabel>
          <Panel>
            <Row>
              <RowText>
                <strong>푸시 알림</strong>
                <span>
                  내 굳이데이에 낭만 평가가 달리면 알려드려요. 지금은 이
                  브라우저에만 설정이 저장됩니다.
                </span>
              </RowText>
              <Switch
                checked={pushOn}
                onChange={setPushOn}
                label="푸시 알림"
              />
            </Row>
          </Panel>
        </Group>

        <Group>
          <GroupLabel>서비스</GroupLabel>
          <Panel>
            <RowButton type="button" disabled>
              <RowText>
                <strong>서비스 소개</strong>
              </RowText>
              <Badge>준비 중</Badge>
            </RowButton>
            <RowButton type="button" disabled>
              <RowText>
                <strong>개인정보 처리방침</strong>
              </RowText>
              <Badge>준비 중</Badge>
            </RowButton>
          </Panel>
        </Group>

        <Group>
          <GroupLabel>계정</GroupLabel>
          <Panel>
            <RowButton type="button" onClick={logout}>
              <RowText>
                <strong>로그아웃</strong>
              </RowText>
              <ChevronRightIcon size={16} />
            </RowButton>
          </Panel>
        </Group>

        <Actions style={{ justifyContent: "center" }}>
          <GhostButton type="button" onClick={() => routeTo("/feed")}>
            피드로 돌아가기
          </GhostButton>
        </Actions>

        <Version>Gooding 1.0.0</Version>
      </Frame>
    </PageBody>
  );
};

export default Setting;
